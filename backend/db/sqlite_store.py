import os
import sqlite3
from contextlib import contextmanager
from datetime import datetime
from dotenv import load_dotenv

# Ensure absolute path for .env loading even when imported standalone
_backend_dir = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
load_dotenv(os.path.join(_backend_dir, ".env"))

DB_PATH = os.path.join(os.path.dirname(__file__), "finance.db")


def _get_postgres_url(direct: bool = False) -> str:
    """Return Neon/Postgres URL if configured, preferring direct URL for DDL."""
    if direct:
        return (os.getenv("DATABASE_URL_UNPOOLED") or os.getenv("DATABASE_URL") or "").strip()
    return (os.getenv("DATABASE_URL") or os.getenv("DATABASE_URL_UNPOOLED") or "").strip()


def is_postgres() -> bool:
    return bool(_get_postgres_url())


def get_conn(direct: bool = False):
    """Return an active Postgres (psycopg) or fallback SQLite connection."""
    pg_url = _get_postgres_url(direct=direct)
    if pg_url:
        import psycopg
        from psycopg.rows import dict_row

        return psycopg.connect(pg_url, row_factory=dict_row, connect_timeout=15)

    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    return conn


@contextmanager
def _db_session(direct: bool = False):
    """Open a connection, commit on success, roll back on error, and close."""
    conn = get_conn(direct=direct)
    try:
        yield conn
        conn.commit()
    except Exception:
        conn.rollback()
        raise
    finally:
        conn.close()


def _sql(sqlite_query: str, pg_query: str | None = None) -> str:
    """Select the dialect-specific query (defaults to swapping ? -> %s)."""
    if is_postgres():
        return pg_query if pg_query is not None else sqlite_query.replace("?", "%s")
    return sqlite_query


def init_db():
    """Create application tables and indexes if they do not exist."""
    if is_postgres():
        ddl_statements = [
            """
            CREATE TABLE IF NOT EXISTS users (
                id TEXT PRIMARY KEY,
                email TEXT,
                created_at TEXT
            )
            """,
            """
            CREATE TABLE IF NOT EXISTS transactions (
                id SERIAL PRIMARY KEY,
                user_id TEXT REFERENCES users(id),
                date TEXT,
                name TEXT,
                amount DOUBLE PRECISION,
                category TEXT,
                source TEXT,
                created_at TEXT
            )
            """,
            """
            CREATE INDEX IF NOT EXISTS idx_transactions_user_date
            ON transactions (user_id, date DESC)
            """,
            """
            CREATE TABLE IF NOT EXISTS uploaded_files (
                id SERIAL PRIMARY KEY,
                user_id TEXT,
                filename TEXT,
                file_type TEXT,
                parsed_count INTEGER,
                uploaded_at TEXT
            )
            """,
        ]
        with _db_session(direct=True) as conn:
            for stmt in ddl_statements:
                conn.execute(stmt)
        return

    with _db_session() as conn:
        conn.executescript("""
            CREATE TABLE IF NOT EXISTS users (
                id TEXT PRIMARY KEY,
                email TEXT,
                created_at TEXT
            );

            CREATE TABLE IF NOT EXISTS transactions (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                user_id TEXT,
                date TEXT,
                name TEXT,
                amount REAL,
                category TEXT,
                source TEXT,
                created_at TEXT,
                FOREIGN KEY (user_id) REFERENCES users(id)
            );

            CREATE TABLE IF NOT EXISTS uploaded_files (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                user_id TEXT,
                filename TEXT,
                file_type TEXT,
                parsed_count INTEGER,
                uploaded_at TEXT
            );
        """)


def upsert_user(user_id: str, email: str = ""):
    query = _sql(
        "INSERT OR IGNORE INTO users (id, email, created_at) VALUES (?, ?, ?)",
        "INSERT INTO users (id, email, created_at) VALUES (%s, %s, %s) ON CONFLICT (id) DO NOTHING",
    )
    with _db_session() as conn:
        conn.execute(query, (user_id, email, datetime.now().isoformat()))


def store_transactions(user_id: str, transactions: list[dict], source: str):
    if not transactions:
        return
    now = datetime.now().isoformat()
    rows = [
        (
            user_id,
            t.get("date"),
            t.get("description") or t.get("name") or "Unknown Transaction",
            t.get("amount", 0),
            t.get("category", "Other"),
            source,
            now,
        )
        for t in transactions
    ]
    query = _sql(
        "INSERT INTO transactions (user_id, date, name, amount, category, source, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)"
    )
    with _db_session() as conn:
        if is_postgres():
            with conn.cursor() as cur:
                cur.executemany(query, rows)
        else:
            conn.executemany(query, rows)


def get_user_transactions(user_id: str, limit: int = 100) -> list[dict]:
    query = _sql(
        "SELECT date, name, amount, category FROM transactions WHERE user_id = ? ORDER BY date DESC LIMIT ?"
    )
    with _db_session() as conn:
        rows = conn.execute(query, (user_id, limit)).fetchall()
    return [dict(r) for r in rows]


def log_upload(user_id: str, filename: str, file_type: str, parsed_count: int):
    query = _sql(
        "INSERT INTO uploaded_files (user_id, filename, file_type, parsed_count, uploaded_at) VALUES (?, ?, ?, ?, ?)"
    )
    with _db_session() as conn:
        conn.execute(query, (user_id, filename, file_type, parsed_count, datetime.now().isoformat()))


# Initialise schema on import
init_db()
