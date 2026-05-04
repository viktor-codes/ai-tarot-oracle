import random

from app.models.reading import CardIn, CardPosition

_EXPECTED_POSITIONS = frozenset({"past", "present", "future"})
_POSITION_ORDER: tuple[CardPosition, CardPosition, CardPosition] = (
    "past",
    "present",
    "future",
)

# Display names sent to the API / model; frontend maps each to `public/decks/major_XX_*.jpg`
# (plus `public/decks/card-back.jpg` for face-down UI).
MAJOR_ARCANA: tuple[str, ...] = (
    "The Fool",
    "The Magician",
    "The High Priestess",
    "The Empress",
    "The Emperor",
    "The Hierophant",
    "The Lovers",
    "The Chariot",
    "Strength",
    "The Hermit",
    "Wheel of Fortune",
    "Justice",
    "The Hanged Man",
    "Death",
    "Temperance",
    "The Devil",
    "The Tower",
    "The Star",
    "The Moon",
    "The Sun",
    "Judgement",
    "The World",
)

_REVERSED_PROBABILITY = 0.3


def assert_valid_three_card_spread(cards: list[CardIn]) -> None:
    """Ensure the spread uses past, present, and future exactly once."""

    if len(cards) != 3:
        msg = "Нужно ровно три карты."
        raise ValueError(msg)
    positions = {c.position for c in cards}
    if positions != _EXPECTED_POSITIONS:
        msg = "В раскладе должны быть позиции прошлое, настоящее и будущее — по одной карте на каждую."
        raise ValueError(msg)


def draw_three_cards(*, rng: random.Random | None = None) -> list[CardIn]:
    """Draw three unique major arcana cards with optional reversal (~30%)."""

    gen = rng if rng is not None else random.Random()
    selected_names = gen.sample(list(MAJOR_ARCANA), 3)
    return [
        CardIn(
            name=name,
            position=position,
            reversed=gen.random() < _REVERSED_PROBABILITY,
        )
        for name, position in zip(selected_names, _POSITION_ORDER, strict=True)
    ]
