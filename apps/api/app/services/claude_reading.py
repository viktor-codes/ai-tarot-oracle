import json
import logging
from typing import Any

from anthropic import APIError, AsyncAnthropic, RateLimitError

from app.models.reading import CardIn, ReadingResponse
from app.prompts.reading import READING_SYSTEM_PROMPT
from app.services.config import get_settings

logger = logging.getLogger(__name__)


class ReadingGenerationError(Exception):
    """Failed to produce a valid reading from the model."""


def _extract_text_content(message_content: list[Any]) -> str:
    parts: list[str] = []
    for block in message_content:
        if getattr(block, "type", None) == "text":
            parts.append(block.text)
    return "".join(parts).strip()


def _strip_optional_code_fence(text: str) -> str:
    stripped = text.strip()
    if not stripped.startswith("```"):
        return stripped
    lines = stripped.split("\n")
    if lines and lines[0].startswith("```"):
        lines = lines[1:]
    if lines and lines[-1].strip() == "```":
        lines = lines[:-1]
    return "\n".join(lines).strip()


async def generate_reading(question: str, cards: list[CardIn]) -> ReadingResponse:
    settings = get_settings()
    client = AsyncAnthropic(api_key=settings.anthropic_api_key)
    payload = {
        "question": question,
        "cards": [c.model_dump() for c in cards],
    }
    user_message = json.dumps(payload, ensure_ascii=False)

    try:
        message = await client.messages.create(
            model=settings.claude_model,
            max_tokens=4096,
            system=READING_SYSTEM_PROMPT,
            messages=[{"role": "user", "content": user_message}],
        )
    except RateLimitError as exc:
        logger.warning("Claude rate limit: %s", exc)
        raise ReadingGenerationError(
            "Слишком много запросов к модели. Подождите немного и попробуйте снова.",
        ) from exc
    except APIError as exc:
        logger.exception("Claude API error")
        raise ReadingGenerationError(
            "Не удалось получить ответ от модели. Попробуйте позже.",
        ) from exc

    raw = _strip_optional_code_fence(_extract_text_content(message.content))
    try:
        data = json.loads(raw)
    except json.JSONDecodeError as exc:
        logger.exception("Invalid JSON from model: %s", raw[:500])
        raise ReadingGenerationError(
            "Модель вернула ответ в неверном формате. Попробуйте ещё раз.",
        ) from exc

    try:
        return ReadingResponse.model_validate(data)
    except Exception as exc:
        logger.exception("Reading JSON did not match schema")
        raise ReadingGenerationError(
            "Ответ модели не удалось разобрать. Попробуйте ещё раз.",
        ) from exc
