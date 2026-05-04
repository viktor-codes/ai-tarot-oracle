from fastapi import APIRouter, HTTPException, status

from app.models.reading import DrawCardsResponse, ReadingRequest, ReadingResponse
from app.services import claude_reading, tarot

router = APIRouter(tags=["reading"])


@router.get(
    "/draw",
    response_model=DrawCardsResponse,
    summary="Draw three random major arcana cards",
)
async def draw_random_spread() -> DrawCardsResponse:
    return DrawCardsResponse(cards=tarot.draw_three_cards())


@router.post("/reading", response_model=ReadingResponse)
async def create_reading(body: ReadingRequest) -> ReadingResponse:
    try:
        tarot.assert_valid_three_card_spread(body.cards)
    except ValueError as exc:
        raise HTTPException(
            status_code=status.HTTP_422_UNPROCESSABLE_ENTITY,
            detail=str(exc),
        ) from exc

    try:
        return await claude_reading.generate_reading(body.question, body.cards)
    except claude_reading.ReadingGenerationError as exc:
        raise HTTPException(
            status_code=status.HTTP_502_BAD_GATEWAY,
            detail=str(exc),
        ) from exc
