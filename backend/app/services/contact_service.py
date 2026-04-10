def save_contact_message(name: str, email: str, message: str) -> dict[str, str]:
    return {
        "name": name,
        "email": email,
        "message": message,
    }
