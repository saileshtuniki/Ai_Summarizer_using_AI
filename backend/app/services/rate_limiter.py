"""
Simple per-user daily rate limiting service.

Uses database counts instead of Redis to keep setup simple.
"""

from fastapi import HTTPException, status
from sqlalchemy.orm import Session

from app.core.config import get_settings
from app.repositories.summary_repository import count_summaries_today

settings = get_settings()


def enforce_daily_limit(db: Session, user_id):
    """
    Raise HTTP 429 if the user has exceeded the daily summary limit.
    """
    used_today = count_summaries_today(db, user_id)
    if used_today >= settings.daily_summary_limit:
        raise HTTPException(
            status_code=status.HTTP_429_TOO_MANY_REQUESTS,
            detail=f"Daily limit of {settings.daily_summary_limit} summaries reached. Resets at midnight UTC.",
        )
