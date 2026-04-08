"""
Summary model definition.

Stores each generated summary associated with a user.
"""

from datetime import datetime, timezone
from uuid import uuid4

from sqlalchemy import Column, String, DateTime, Enum, Integer, ForeignKey, Text
from sqlalchemy.dialects.postgresql import UUID

from app.core.database import Base
import enum


class InputType(str, enum.Enum):
    TEXT = "text"
    URL = "url"


class Summary(Base):
    __tablename__ = "summaries"

    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid4, index=True)
    user_id = Column(UUID(as_uuid=True), ForeignKey("users.id", ondelete="CASCADE"), nullable=False)
    input_type = Column(Enum(InputType), nullable=False)
    original_length = Column(Integer, nullable=False)
    summary = Column(Text, nullable=False)
    summary_length = Column(String, nullable=False)  # short | medium | detailed
    source_url = Column(String, nullable=True)
    created_at = Column(DateTime(timezone=True), default=lambda: datetime.now(timezone.utc))
