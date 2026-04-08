"""
Schemas for summarization endpoints.
"""

from datetime import datetime
from typing import Optional, List
from uuid import UUID

from pydantic import BaseModel, AnyHttpUrl, Field


class TextSummarizeRequest(BaseModel):
    text: str = Field(..., min_length=100, description="Text to be summarized")
    length: str = Field("short", pattern="^(short|medium|detailed)$")


class UrlSummarizeRequest(BaseModel):
    url: AnyHttpUrl
    length: str = Field("short", pattern="^(short|medium|detailed)$")


class SummaryItem(BaseModel):
    id: UUID
    summary: str
    input_type: str
    summary_length: str
    source_url: Optional[str] = None
    original_length: int
    created_at: datetime

    class Config:
        from_attributes = True


class SummarizeResponse(BaseModel):
    id: UUID
    summary: str
    word_count: int
    original_length: int
    input_type: str
    summary_length: str
    source_url: Optional[str] = None
    created_at: datetime


class SummaryListResponse(BaseModel):
    total: int
    page: int
    limit: int
    results: List[SummaryItem]
