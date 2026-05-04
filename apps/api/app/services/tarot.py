from app.models.reading import CardIn

_EXPECTED_POSITIONS = frozenset({"past", "present", "future"})


def assert_valid_three_card_spread(cards: list[CardIn]) -> None:
    """Ensure the spread uses past, present, and future exactly once."""

    if len(cards) != 3:
        msg = "Expected exactly three cards"
        raise ValueError(msg)
    positions = {c.position for c in cards}
    if positions != _EXPECTED_POSITIONS:
        msg = "Cards must include past, present, and future exactly once each"
        raise ValueError(msg)
