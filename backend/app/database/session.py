"""SQLite connection handling and database initialisation.

Stage 1 only sets up the database file and a schema-version table so that
persistence across container recreation can be verified. Workout and user
tables will be added in later stages.
"""

import logging
import sqlite3
from contextlib import contextmanager
from typing import Iterator

from app.core.config import settings

logger = logging.getLogger("voicemate.database")

SCHEMA_VERSION = 1


@contextmanager
def get_connection() -> Iterator[sqlite3.Connection]:
    """Yield a SQLite connection with sensible defaults, closing it afterwards."""
    conn = sqlite3.connect(settings.database_path)
    conn.row_factory = sqlite3.Row
    conn.execute("PRAGMA foreign_keys = ON")
    try:
        yield conn
        conn.commit()
    except Exception:
        conn.rollback()
        raise
    finally:
        conn.close()


def init_db() -> None:
    """Create the database file and baseline schema if they do not exist."""
    settings.data_dir.mkdir(parents=True, exist_ok=True)
    with get_connection() as conn:
        conn.execute(
            """
            CREATE TABLE IF NOT EXISTS schema_info (
                id INTEGER PRIMARY KEY CHECK (id = 1),
                version INTEGER NOT NULL,
                initialised_at TEXT NOT NULL DEFAULT (datetime('now'))
            )
            """
        )
        row = conn.execute("SELECT version FROM schema_info WHERE id = 1").fetchone()
        if row is None:
            conn.execute(
                "INSERT INTO schema_info (id, version) VALUES (1, ?)",
                (SCHEMA_VERSION,),
            )
            logger.info("Created new database (schema version %s)", SCHEMA_VERSION)
        else:
            logger.info("Existing database found (schema version %s)", row["version"])
