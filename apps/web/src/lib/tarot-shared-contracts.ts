/**
 * KEEP IN SYNC with `packages/shared-types/index.ts`.
 * Next.js Turbopack only resolves modules under `apps/web`; this file is copied by `npm run sync-shared-types`.
 * Do not edit by hand — change the package file and re-run sync.
 */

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

export interface DrawCardsResponse {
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

/** Face-down card; file lives in Next.js `public/decks/`. */
export const CARD_BACK_PUBLIC_PATH = "/decks/card-back.jpg" as const;

/**
 * Maps API `cards[].name` (major arcana, English titles) to files under Next.js `public/decks/`.
 * Keep keys in sync with `MAJOR_ARCANA` in `apps/api/app/services/tarot.py`.
 */
export const MAJOR_ARCANA_PUBLIC_PATH_BY_NAME = {
  "The Fool": "/decks/major_00_Fool.jpg",
  "The Magician": "/decks/major_01_Magician.jpg",
  "The High Priestess": "/decks/major_02_High_Priestess.jpg",
  "The Empress": "/decks/major_03_Empress.jpg",
  "The Emperor": "/decks/major_04_Emperor.jpg",
  "The Hierophant": "/decks/major_05_Hierophant.jpg",
  "The Lovers": "/decks/major_06_Lovers.jpg",
  "The Chariot": "/decks/major_07_Chariot.jpg",
  Strength: "/decks/major_08_Strength.jpg",
  "The Hermit": "/decks/major_09_Hermit.jpg",
  "Wheel of Fortune": "/decks/major_10_Wheel_of_Fortune.jpg",
  Justice: "/decks/major_11_Justice.jpg",
  "The Hanged Man": "/decks/major_12_Hanged_Man.jpg",
  Death: "/decks/major_13_Death.jpg",
  Temperance: "/decks/major_14_Temperance.jpg",
  "The Devil": "/decks/major_15_Devil.jpg",
  "The Tower": "/decks/major_16_Tower.jpg",
  "The Star": "/decks/major_17_Star.jpg",
  "The Moon": "/decks/major_18_Moon.jpg",
  "The Sun": "/decks/major_19_Sun.jpg",
  Judgement: "/decks/major_20_Judgement.jpg",
  "The World": "/decks/major_21_World.jpg",
} as const;

export type MajorArcanaCardName = keyof typeof MAJOR_ARCANA_PUBLIC_PATH_BY_NAME;

export function getMajorArcanaPublicPath(cardName: string): string | undefined {
  const paths = MAJOR_ARCANA_PUBLIC_PATH_BY_NAME as Record<string, string>;
  return paths[cardName];
}
