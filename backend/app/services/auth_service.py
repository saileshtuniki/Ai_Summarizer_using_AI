"""
Authentication service.

Encapsulates login, registration, and current-user extraction.
"""

from datetime import timedelta
from typing import Optional

from fastapi import Depends, HTTPException, status
from fastapi.security import OAuth2PasswordBearer
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.core.security import verify_password, hash_password, create_access_token, decode_access_token
from app.repositories.user_repository import get_user_by_email, create_user
from app.schemas.auth import AuthUser

oauth2_scheme = OAuth2PasswordBearer(tokenUrl="/auth/login")


def register_user(db: Session, email: str, password: str) -> AuthUser:
    """
    Register a new user with hashed password.
    """
    existing = get_user_by_email(db, email)
    if existing:
        raise HTTPException(status_code=400, detail="Email already registered")

    password_hash = hash_password(password)
    user = create_user(db, email=email, password_hash=password_hash)
    return AuthUser.model_validate(user)


def authenticate_user(db: Session, email: str, password: str) -> Optional[AuthUser]:
    """
    Validate credentials and return user if valid.
    """
    user = get_user_by_email(db, email)
    if not user:
        return None
    if not verify_password(password, user.password_hash):
        return None
    return AuthUser.model_validate(user)


def create_user_token(user: AuthUser) -> str:
    """
    Create a JWT token for the given user.
    """
    claims = {"sub": str(user.id), "email": user.email}
    return create_access_token(claims, expires_delta=timedelta(minutes=60))


def get_current_user(
    token: str = Depends(oauth2_scheme),
    db: Session = Depends(get_db),
) -> AuthUser:
    """
    FastAPI dependency to retrieve the currently authenticated user from JWT.
    """
    payload = decode_access_token(token)
    if payload is None or "sub" not in payload:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Could not validate credentials",
        )
    user_id = payload["sub"]
    from app.models.user import User  # import here to avoid circular

    user = db.query(User).filter(User.id == user_id).first()
    if not user:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="User no longer exists",
        )
    return AuthUser.model_validate(user)
