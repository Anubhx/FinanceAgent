import os

from clerk_backend_api.security import VerifyTokenOptions, verify_token
from fastapi import Header, HTTPException


def current_user(authorization: str = Header(default="")) -> str:
    """Return the signed-in Clerk user id, or reject the request."""
    token = authorization.removeprefix("Bearer ").strip()
    if not token:
        raise HTTPException(status_code=401, detail="Sign in required")
    secret = os.getenv("CLERK_SECRET_KEY")
    if not secret:
        raise HTTPException(status_code=500, detail="CLERK_SECRET_KEY is not set on the API")
    try:
        claims = verify_token(token, VerifyTokenOptions(secret_key=secret))
    except Exception:
        raise HTTPException(status_code=401, detail="Invalid or expired session")
    return claims["sub"]
