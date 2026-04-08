"""
Application configuration module.

Loads environment variables and exposes a Settings object used across the app.
"""

from functools import lru_cache
# from pydantic import BaseSettings, Field
from pydantic import Field
from pydantic_settings import BaseSettings

class Settings(BaseSettings):
    app_name: str = Field("AI Content Summarizer API", env="APP_NAME")
    app_env: str = Field("local", env="APP_ENV")

    secret_key: str = Field(..., env="SECRET_KEY")
    algorithm: str = Field("HS256", env="ALGORITHM")
    access_token_expire_minutes: int = Field(60, env="ACCESS_TOKEN_EXPIRE_MINUTES")

    database_url: str = Field(..., env="DATABASE_URL")

    google_api_key: str = Field(..., env="GOOGLE_API_KEY")

    daily_summary_limit: int = Field(10, env="DAILY_SUMMARY_LIMIT")

    class Config:
        env_file = ".env"
        env_file_encoding = "utf-8"


@lru_cache
def get_settings() -> Settings:
    """Return cached Settings instance so env is read only once."""
    return Settings()
