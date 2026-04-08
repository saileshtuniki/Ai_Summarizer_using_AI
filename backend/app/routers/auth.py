"""
Authentication endpoints: register and login.

Provides JWT-based authentication for the API.
"""

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.schemas.auth import RegisterRequest, LoginRequest, TokenResponse, AuthUser
from app.services.auth_service import register_user, authenticate_user, create_user_token

router = APIRouter(prefix="/auth", tags=["Auth"])


@router.post("/register", response_model=AuthUser, status_code=status.HTTP_201_CREATED)
def register(payload: RegisterRequest, db: Session = Depends(get_db)):
    """
    Register a new user.

    Returns user details (without password).
    """
    return register_user(db, email=payload.email, password=payload.password)


@router.post("/login", response_model=TokenResponse)
def login(payload: LoginRequest, db: Session = Depends(get_db)):
    """
    Login with email and password.

    Returns a JWT access token on success.
    """
    user = authenticate_user(db, payload.email, payload.password)
    if not user:
        raise HTTPException(status_code=400, detail="Incorrect email or password")
    token = create_user_token(user)
    return TokenResponse(access_token=token)
