"use client";

import type { CardPosition, ThreeCardSpread } from "@/src/lib/tarot-contracts";

import { TarotCardImage } from "@/src/components/tarot-card-image";

const POSITION_LABEL_RU: Record<CardPosition, string> = {
  past: "Прошлое",
  present: "Настоящее",
  future: "Будущее",
};

export interface TarotSpreadPreviewProps {
  cards: ThreeCardSpread;
  showFaces: boolean;
  priorityFirst?: boolean;
}

export function TarotSpreadPreview({
  cards,
  showFaces,
  priorityFirst = false,
}: TarotSpreadPreviewProps) {
  return (
    <ul
      className="flex flex-col gap-6 sm:flex-row sm:flex-wrap sm:justify-center sm:gap-4"
      aria-label="Расклад из трёх карт"
    >
      {cards.map((card, index) => (
        <li key={`${card.position}-${card.name}`} className="flex flex-col items-center gap-2">
          <span className="text-sm font-medium text-zinc-600 dark:text-zinc-400">
            {POSITION_LABEL_RU[card.position]}
          </span>
          <TarotCardImage
            cardName={card.name}
            isReversed={card.reversed === true}
            showFace={showFaces}
            priority={priorityFirst === true && index === 0}
          />
          {showFaces === true ? (
            <p className="max-w-[140px] text-center text-xs text-zinc-500 dark:text-zinc-400">
              {card.name}
              {card.reversed === true ? (
                <span className="block text-amber-700 dark:text-amber-400">
                  Перевёрнутая
                </span>
              ) : null}
            </p>
          ) : null}
        </li>
      ))}
    </ul>
  );
}
