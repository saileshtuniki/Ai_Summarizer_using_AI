"""
Repository for summary-related database operations.
"""

from typing import List, Tuple
from uuid import UUID

from sqlalchemy.orm import Session

from app.models.summary import Summary, InputType


def create_summary(
    db: Session,
    *,
    user_id: UUID,
    input_type: InputType,
    original_length: int,
    summary_text: str,
    summary_length: str,
    source_url: str | None = None,
) -> Summary:
    summary = Summary(
        user_id=user_id,
        input_type=input_type,
        original_length=original_length,
        summary=summary_text,
        summary_length=summary_length,
        source_url=source_url,
    )
    db.add(summary)
    db.commit()
    db.refresh(summary)
    return summary


def get_summaries_for_user(
    db: Session,
    user_id: UUID,
    page: int,
    limit: int,
) -> Tuple[int, List[Summary]]:
    query = db.query(Summary).filter(Summary.user_id == user_id).order_by(Summary.created_at.desc())
    total = query.count()
    results = query.offset((page - 1) * limit).limit(limit).all()
    return total, results


def count_summaries_today(db: Session, user_id: UUID) -> int:
    """
    Count how many summaries the user generated today.

    For simplicity, this uses date comparison on created_at.
    """
    from datetime import datetime, timezone

    today = datetime.now(timezone.utc).date()
    return (
        db.query(Summary)
        .filter(Summary.user_id == user_id)
        .filter(Summary.created_at >= datetime.combine(today, datetime.min.time(), tzinfo=timezone.utc))
        .count()
    )
