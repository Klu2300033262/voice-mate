"""Central API router. Register all endpoint modules here."""

from fastapi import APIRouter

from app.api.health import router as health_router

api_router = APIRouter()
api_router.include_router(health_router, tags=["health"])

# Future stages will register additional routers here, e.g.:
# api_router.include_router(workouts_router, prefix="/workouts", tags=["workouts"])
