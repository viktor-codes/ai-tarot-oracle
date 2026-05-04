from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.routers import health, reading
from app.services.config import get_settings


def create_app() -> FastAPI:
    settings = get_settings()
    application = FastAPI(title="Tarot API", version="0.1.0")

    origins = [o.strip() for o in settings.allowed_origins.split(",") if o.strip()]
    application.add_middleware(
        CORSMiddleware,
        allow_origins=origins,
        allow_credentials=True,
        allow_methods=["*"],
        allow_headers=["*"],
    )

    application.include_router(health.router)
    application.include_router(reading.router, prefix="/api")
    return application


app = create_app()
