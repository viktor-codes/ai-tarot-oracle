"use client";

import type { ReadingResponse } from "@/src/lib/tarot-contracts";

export interface ReadingResultSectionProps {
  reading: ReadingResponse;
  onNewReading: () => void;
}

const POSITION_LABEL: Record<string, string> = {
  past: "Прошлое",
  present: "Настоящее",
  future: "Будущее",
};

export function ReadingResultSection({
  reading,
  onNewReading,
}: ReadingResultSectionProps) {
  return (
    <section
      className="rounded-2xl border border-violet-200/80 bg-violet-50/50 p-6 shadow-sm dark:border-violet-900/50 dark:bg-violet-950/30"
      aria-labelledby="result-heading"
    >
      <h2
        id="result-heading"
        className="text-lg font-semibold text-zinc-900 dark:text-zinc-50"
      >
        Толкование
      </h2>
      <div className="mt-4 flex flex-col gap-8">
        <ol className="flex flex-col gap-6">
          {reading.cards.map((card) => (
            <li
              key={`${card.position}-${card.name}`}
              className="rounded-xl border border-zinc-200 bg-white/90 p-4 dark:border-zinc-700 dark:bg-zinc-900/90"
            >
              <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">
                {card.name}
                <span className="ml-2 text-sm font-normal text-violet-700 dark:text-violet-300">
                  ({POSITION_LABEL[card.position] ?? card.position})
                </span>
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
                {card.interpretation}
              </p>
            </li>
          ))}
        </ol>
        <div>
          <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-50">
            Общий вывод
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
            {reading.overall_reading}
          </p>
        </div>
        <div>
          <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-50">
            Совет
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
            {reading.advice}
          </p>
        </div>
      </div>
      <button
        type="button"
        onClick={onNewReading}
        className="mt-6 inline-flex min-h-11 items-center justify-center rounded-full border border-zinc-400 bg-transparent px-5 py-2.5 text-sm font-semibold text-zinc-900 transition hover:bg-zinc-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-500 dark:border-zinc-500 dark:text-zinc-100 dark:hover:bg-zinc-800"
      >
        Новое гадание
      </button>
    </section>
  );
}
