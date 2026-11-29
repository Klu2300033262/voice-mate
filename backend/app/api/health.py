"""Health check endpoint."""

from fastapi import APIRouter

from app import __version__

router = APIRouter()


@router.get("/health")
async def health_check() -> dict:
    """Report service health for monitoring and the frontend status badge."""
    return {
        "status": "healthy",
        "application": "VoiceMate",
        "version": __version__,
    }
