"""Application configuration loaded from environment variables.

Every setting has a safe default so the project starts without a .env file.
"""

import os
from dataclasses import dataclass, field
from pathlib import Path


def _default_data_dir() -> Path:
    """Resolve the data directory, preferring the env var if provided."""
    return Path(os.getenv("VOICEMATE_DATA_DIR", "./data"))


def _default_cors_origins() -> list[str]:
    """Parse allowed CORS origins from a comma-separated env var."""
    raw = os.getenv(
        "VOICEMATE_CORS_ORIGINS",
        "http://localhost:3000,http://127.0.0.1:3000,http://localhost:5173,http://127.0.0.1:5173",
    )
    return [origin.strip() for origin in raw.split(",") if origin.strip()]


@dataclass(frozen=True)
class Settings:
    """Runtime settings for the VoiceMate backend."""

    data_dir: Path = field(default_factory=_default_data_dir)
    cors_origins: list[str] = field(default_factory=_default_cors_origins)

    @property
    def database_path(self) -> Path:
        return self.data_dir / "voicemate.db"


settings = Settings()
