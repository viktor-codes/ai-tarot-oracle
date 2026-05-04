from functools import lru_cache

from pydantic import Field
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=".env", env_file_encoding="utf-8")

    anthropic_api_key: str = Field(description="Anthropic API key")
    allowed_origins: str = Field(
        default="http://localhost:3000",
        description="Comma-separated CORS origins",
    )
    claude_model: str = Field(
        default="claude-sonnet-4-20250514",
        description="Claude model id for readings",
    )


@lru_cache
def get_settings() -> Settings:
    return Settings()
