import random

from app.services import tarot


def test_draw_three_cards_deterministic_with_same_rng() -> None:
    first = tarot.draw_three_cards(rng=random.Random(42))
    second = tarot.draw_three_cards(rng=random.Random(42))
    assert first == second


def test_draw_three_cards_unique_names_valid_positions() -> None:
    cards = tarot.draw_three_cards(rng=random.Random(0))
    names = [c.name for c in cards]
    assert len(names) == len(set(names))
    assert {c.position for c in cards} == {"past", "present", "future"}
    for card in cards:
        assert card.name in tarot.MAJOR_ARCANA
