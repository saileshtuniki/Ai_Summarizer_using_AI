"""
Common schema objects shared across the app.
"""

from datetime import datetime
from uuid import UUID
from pydantic import BaseModel, EmailStr


class UserBase(BaseModel):
    email: EmailStr


class UserOut(UserBase):
    id: UUID
    created_at: datetime

    class Config:
        from_attributes = True  # enables ORM mode in Pydantic v2
