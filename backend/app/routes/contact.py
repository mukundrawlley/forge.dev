from fastapi import APIRouter

from app.config.settings import settings
from app.schemas.contact import ContactRequest
from app.services.contact_service import save_contact_message

router = APIRouter(prefix="/contact", tags=["contact"])


@router.post("/")
def submit_contact(payload: ContactRequest) -> dict[str, str]:
    save_contact_message(payload.name, payload.email, payload.message)
    return {
        "status": "received",
        "app": settings.app_name,
        "contact": payload.email,
    }
