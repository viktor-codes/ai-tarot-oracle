export type CardPosition = "past" | "present" | "future";

export interface TarotCardBase {
  name: string;
  position: CardPosition;
  reversed?: boolean;
}

export type ThreeCardSpread = readonly [
  TarotCardBase,
  TarotCardBase,
  TarotCardBase,
];

export interface ReadingRequest {
  question: string;
  cards: ThreeCardSpread;
}

export interface InterpretedCard {
  name: string;
  position: string;
  interpretation: string;
}

export interface ReadingResponse {
  cards: InterpretedCard[];
  overall_reading: string;
  advice: string;
}
