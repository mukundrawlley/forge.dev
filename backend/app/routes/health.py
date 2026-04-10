from fastapi import APIRouter

from app.config.settings import settings

router = APIRouter(tags=["health"])


@router.get("/health")
def health_check() -> dict[str, str]:
    return {
        "status": "ok",
        "app": settings.app_name,
        "version": settings.app_version,
    }


@router.get("/stack")
def stack_info() -> dict[str, list[str]]:
    return {
        "frontend": ["React (Vite)", "Tailwind CSS", "Framer Motion", "Spline"],
        "backend": ["FastAPI", "Uvicorn", "Pydantic"],
        "database": ["SQLite", "PostgreSQL"],
    }
