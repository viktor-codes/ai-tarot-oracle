from typing import Literal

from pydantic import BaseModel, ConfigDict, Field

CardPosition = Literal["past", "present", "future"]


class CardIn(BaseModel):
    model_config = ConfigDict(extra="forbid")

    name: str = Field(description="Tarot card name")
    position: CardPosition
    reversed: bool = Field(default=False, description="Whether the card is reversed")


class ReadingRequest(BaseModel):
    model_config = ConfigDict(extra="forbid")

    question: str = Field(min_length=1, description="The querent's question")
    cards: list[CardIn] = Field(
        min_length=3,
        max_length=3,
        description="Three cards: past, present, future",
    )


class CardOut(BaseModel):
    model_config = ConfigDict(extra="forbid")

    name: str
    position: str
    interpretation: str


class ReadingResponse(BaseModel):
    model_config = ConfigDict(extra="forbid")

    cards: list[CardOut]
    overall_reading: str
    advice: str


class DrawCardsResponse(BaseModel):
    model_config = ConfigDict(extra="forbid")

    cards: list[CardIn] = Field(
        min_length=3,
        max_length=3,
        description="Three randomly drawn major arcana cards in spread order",
    )
