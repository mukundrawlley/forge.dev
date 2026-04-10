from pydantic import BaseModel


class HealthResponse(BaseModel):
    status: str
    app: str
    version: str


class StackResponse(BaseModel):
    frontend: list[str]
    backend: list[str]
    database: list[str]
