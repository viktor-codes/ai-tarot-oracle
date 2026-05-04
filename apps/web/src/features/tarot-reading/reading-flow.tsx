"use client";

import type { ThreeCardSpread } from "@/src/lib/tarot-contracts";

import { DrawCardsSection } from "@/src/features/tarot-reading/draw-cards-section";
import { QuestionFormSection } from "@/src/features/tarot-reading/question-form-section";
import { ReadingResultSection } from "@/src/features/tarot-reading/reading-result-section";
import { TarotSpreadPreview } from "@/src/features/tarot-reading/tarot-spread-preview";
import type { TarotFlowState } from "@/src/features/tarot-reading/use-tarot-reading-flow";
import { useTarotReadingFlow } from "@/src/features/tarot-reading/use-tarot-reading-flow";

function SpreadSkeleton() {
  return (
    <div
      className="flex flex-col gap-6 sm:flex-row sm:justify-center sm:gap-4"
      aria-hidden
    >
      {(["Прошлое", "Настоящее", "Будущее"] as const).map((label) => (
        <div key={label} className="flex flex-col items-center gap-2">
          <span className="text-sm font-medium text-zinc-500">{label}</span>
          <div className="h-[210px] w-[140px] max-w-full animate-pulse rounded-xl bg-zinc-200 dark:bg-zinc-800" />
        </div>
      ))}
    </div>
  );
}

function ErrorBanner({
  message,
  onRetry,
  onReset,
}: {
  message: string;
  onRetry?: () => void;
  onReset?: () => void;
}) {
  const hasActions = onRetry != null || onReset != null;
  return (
    <div
      className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-900 dark:border-red-900/60 dark:bg-red-950/40 dark:text-red-100"
      role="alert"
    >
      <p>{message}</p>
      {hasActions === true ? (
        <div className="mt-3 flex flex-wrap gap-2">
          {onRetry != null ? (
            <button
              type="button"
              onClick={() => {
                void onRetry();
              }}
              className="inline-flex min-h-10 items-center rounded-lg border border-red-300 bg-red-100/80 px-3 text-sm font-medium text-red-900 hover:bg-red-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-500 dark:border-red-700 dark:bg-red-900/30 dark:text-red-50 dark:hover:bg-red-900/50"
            >
              Повторить
            </button>
          ) : null}
          {onReset != null ? (
            <button
              type="button"
              onClick={onReset}
              className="inline-flex min-h-10 items-center rounded-lg border border-red-200 bg-transparent px-3 text-sm font-medium text-red-900 hover:bg-red-100/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-500 dark:border-red-800 dark:text-red-100 dark:hover:bg-red-900/30"
            >
              Сброс
            </button>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}

function getSpreadCards(flow: TarotFlowState): ThreeCardSpread | null {
  if (
    flow.kind === "ready" ||
    flow.kind === "reading_loading" ||
    flow.kind === "reading_error" ||
    flow.kind === "done"
  ) {
    return flow.cards;
  }
  return null;
}

export function ReadingFlow() {
  const { state, startDraw, submitReading, retryReading, reset } =
    useTarotReadingFlow();

  const spreadCards = getSpreadCards(state);

  const showFaces =
    state.kind === "ready" ||
    state.kind === "reading_loading" ||
    state.kind === "reading_error" ||
    state.kind === "done";

  const showQuestionForm =
    state.kind === "ready" ||
    state.kind === "reading_loading" ||
    state.kind === "reading_error";

  const questionEnabled = state.kind === "ready" || state.kind === "reading_error";

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-8 px-4 py-10 sm:px-6">
      <header className="text-center sm:text-left">
        <p className="text-sm font-medium uppercase tracking-wider text-violet-700 dark:text-violet-400">
          Таро · три карты
        </p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
          Расклад на прошлое, настоящее и будущее
        </h1>
        <p className="mt-3 max-w-2xl text-pretty text-zinc-600 dark:text-zinc-400">
          Карты подбирает сервер, толкование формирует модель на основе вашего
          вопроса.
        </p>
      </header>

      {state.kind === "draw_error" ? (
        <ErrorBanner
          message={state.message}
          onRetry={startDraw}
          onReset={reset}
        />
      ) : null}

      {state.kind === "reading_error" ? (
        <ErrorBanner
          message={state.message}
          onRetry={retryReading}
          onReset={reset}
        />
      ) : null}

      <DrawCardsSection
        onDraw={startDraw}
        isDrawing={state.kind === "drawing"}
        disabled={
          state.kind === "ready" ||
          state.kind === "reading_loading" ||
          state.kind === "done"
        }
      />

      {state.kind === "drawing" ? (
        <section
          className="rounded-2xl border border-dashed border-zinc-300 bg-zinc-50/80 p-6 dark:border-zinc-700 dark:bg-zinc-900/50"
          aria-busy="true"
          aria-live="polite"
        >
          <p className="mb-4 text-sm text-zinc-600 dark:text-zinc-400">
            Вытаскиваем три карты…
          </p>
          <SpreadSkeleton />
        </section>
      ) : null}

      {spreadCards != null ? (
        <section
          className="rounded-2xl border border-zinc-200 bg-white/80 p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900/80"
          aria-label="Ваш расклад"
        >
          <h2 className="mb-4 text-base font-semibold text-zinc-900 dark:text-zinc-50">
            Ваши карты
          </h2>
          <TarotSpreadPreview
            cards={spreadCards}
            showFaces={showFaces}
            priorityFirst
          />
          {showFaces === true ? (
            <p className="mt-4 text-center text-xs text-zinc-500 sm:text-left dark:text-zinc-400">
              При перевёрнутой карте изображение повернуто на 180° — это только
              визуальная подсказка.
            </p>
          ) : null}
        </section>
      ) : null}

      {showQuestionForm === true && spreadCards != null ? (
        <QuestionFormSection
          onSubmitQuestion={(q) => void submitReading(q, spreadCards)}
          disabled={questionEnabled === false}
          isSubmitting={state.kind === "reading_loading"}
        />
      ) : null}

      {state.kind === "done" ? (
        <ReadingResultSection reading={state.reading} onNewReading={reset} />
      ) : null}
    </div>
  );
}
