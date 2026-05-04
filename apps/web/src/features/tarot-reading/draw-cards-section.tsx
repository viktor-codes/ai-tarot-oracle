"use client";

export interface DrawCardsSectionProps {
  onDraw: () => void;
  isDrawing: boolean;
  disabled?: boolean;
}

export function DrawCardsSection({
  onDraw,
  isDrawing,
  disabled = false,
}: DrawCardsSectionProps) {
  return (
    <section
      id="tarot-start"
      className="scroll-mt-6 rounded-2xl border border-zinc-200 bg-white/80 p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900/80"
      aria-labelledby="draw-heading"
    >
      <h2
        id="draw-heading"
        className="text-lg font-semibold text-zinc-900 dark:text-zinc-50"
      >
        Шаг 1. Вытянуть карты
      </h2>
      <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
        Случайный расклад из трёх старших арканов: прошлое, настоящее и будущее.
      </p>
      <button
        type="button"
        onClick={onDraw}
        disabled={disabled === true || isDrawing === true}
        className="mt-4 inline-flex min-h-11 items-center justify-center rounded-full bg-violet-700 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-violet-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-500 disabled:pointer-events-none disabled:opacity-50 dark:bg-violet-600 dark:hover:bg-violet-500"
      >
        {isDrawing === true ? "Тасуем колоду…" : "Вытянуть карты"}
      </button>
    </section>
  );
}
