"""
Summarization endpoints: text and URL, plus listing past summaries.
"""

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.models.summary import InputType
from app.schemas.auth import AuthUser
from app.schemas.summarize import (
    TextSummarizeRequest,
    UrlSummarizeRequest,
    SummarizeResponse,
    SummaryListResponse,
)
from app.services.auth_service import get_current_user
from app.services.gemini_service import summarize_text_with_gemini
from app.services.rate_limiter import enforce_daily_limit
from app.repositories.summary_repository import (
    create_summary,
    get_summaries_for_user,
)
from app.utils.url_fetcher import fetch_url_content

router = APIRouter(prefix="/summarize", tags=["Summarize"])


@router.post("/text", response_model=SummarizeResponse)
def summarize_text_endpoint(
    payload: TextSummarizeRequest,
    db: Session = Depends(get_db),
    current_user: AuthUser = Depends(get_current_user),
):
    """
    Summarize raw text using Gemini.

    - Enforces per-user daily rate limit.
    - Stores result in PostgreSQL.
    """
    enforce_daily_limit(db, current_user.id)

    original_text = payload.text.strip()
    original_length = len(original_text)

    summary_text = summarize_text_with_gemini(original_text, payload.length)

    summary_obj = create_summary(
        db,
        user_id=current_user.id,
        input_type=InputType.TEXT,
        original_length=original_length,
        summary_text=summary_text,
        summary_length=payload.length,
        source_url=None,
    )

    return SummarizeResponse(
        id=summary_obj.id,
        summary=summary_obj.summary,
        word_count=len(summary_obj.summary.split()),
        original_length=summary_obj.original_length,
        input_type=summary_obj.input_type.value,
        summary_length=summary_obj.summary_length,
        source_url=summary_obj.source_url,
        created_at=summary_obj.created_at,
    )


@router.post("/url", response_model=SummarizeResponse)
async def summarize_url_endpoint(
    payload: UrlSummarizeRequest,
    db: Session = Depends(get_db),
    current_user: AuthUser = Depends(get_current_user),
):
    """
    Summarize the main text content of a web page given its URL.
    """
    enforce_daily_limit(db, current_user.id)

    content = await fetch_url_content(str(payload.url))
    if not content:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Failed to extract enough content from URL.",
        )

    original_length = len(content)
    summary_text = summarize_text_with_gemini(content, payload.length)

    summary_obj = create_summary(
        db,
        user_id=current_user.id,
        input_type=InputType.URL,
        original_length=original_length,
        summary_text=summary_text,
        summary_length=payload.length,
        source_url=str(payload.url),
    )

    return SummarizeResponse(
        id=summary_obj.id,
        summary=summary_obj.summary,
        word_count=len(summary_obj.summary.split()),
        original_length=summary_obj.original_length,
        input_type=summary_obj.input_type.value,
        summary_length=summary_obj.summary_length,
        source_url=summary_obj.source_url,
        created_at=summary_obj.created_at,
    )


@router.get("", response_model=SummaryListResponse)
def list_summaries(
    page: int = 1,
    limit: int = 10,
    db: Session = Depends(get_db),
    current_user: AuthUser = Depends(get_current_user),
):
    """
    Retrieve paginated summaries for the current user.
    """
    page = max(page, 1)
    limit = max(min(limit, 50), 1)

    total, summaries = get_summaries_for_user(db, current_user.id, page, limit)
    return SummaryListResponse(
        total=total,
        page=page,
        limit=limit,
        results=summaries,
    )
