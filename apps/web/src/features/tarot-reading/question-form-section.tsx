"use client";

import type { FormEvent } from "react";
import { useState } from "react";

export interface QuestionFormSectionProps {
  onSubmitQuestion: (question: string) => void;
  disabled?: boolean;
  isSubmitting: boolean;
}

export function QuestionFormSection({
  onSubmitQuestion,
  disabled = false,
  isSubmitting,
}: QuestionFormSectionProps) {
  const [value, setValue] = useState("");
  const [touched, setTouched] = useState(false);

  const trimmed = value.trim();
  const showError = touched === true && trimmed.length === 0;

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setTouched(true);
    if (trimmed.length === 0) {
      return;
    }
    onSubmitQuestion(trimmed);
  };

  return (
    <section
      className="rounded-2xl border border-zinc-200 bg-white/80 p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900/80"
      aria-labelledby="question-heading"
    >
      <h2
        id="question-heading"
        className="text-lg font-semibold text-zinc-900 dark:text-zinc-50"
      >
        Шаг 2. Ваш вопрос
      </h2>
      <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
        Сформулируйте вопрос — ответ свяжет карты с вашей ситуацией.
      </p>
      <form onSubmit={handleSubmit} className="mt-4 flex flex-col gap-3">
        <label htmlFor="reading-question" className="sr-only">
          Вопрос для расклада
        </label>
        <textarea
          id="reading-question"
          name="question"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onBlur={() => setTouched(true)}
          rows={4}
          disabled={disabled === true || isSubmitting === true}
          placeholder="Например: что мне важно учесть в ближайшем проекте?"
          aria-invalid={showError === true}
          aria-describedby={showError === true ? "question-error" : undefined}
          className="min-h-[100px] w-full resize-y rounded-xl border border-zinc-300 bg-white px-4 py-3 text-zinc-900 placeholder:text-zinc-400 focus-visible:border-violet-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-violet-500/30 disabled:opacity-60 dark:border-zinc-600 dark:bg-zinc-950 dark:text-zinc-100"
        />
        {showError === true ? (
          <p id="question-error" className="text-sm text-red-600 dark:text-red-400" role="alert">
            Введите вопрос — хотя бы одно предложение.
          </p>
        ) : null}
        <button
          type="submit"
          disabled={
            disabled === true || isSubmitting === true || trimmed.length === 0
          }
          className="inline-flex min-h-11 items-center justify-center rounded-full bg-zinc-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-zinc-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-500 disabled:pointer-events-none disabled:opacity-50 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
        >
          {isSubmitting === true ? "Получаем толкование…" : "Получить толкование"}
        </button>
      </form>
    </section>
  );
}
