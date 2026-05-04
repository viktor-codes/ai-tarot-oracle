"use client";

export default function AppError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="flex min-h-full flex-col items-center justify-center px-4 py-16">
      <div className="max-w-md rounded-2xl border border-red-200 bg-red-50 p-6 text-center dark:border-red-900/50 dark:bg-red-950/40">
        <h1 className="text-lg font-semibold text-red-900 dark:text-red-100">
          Что-то пошло не так
        </h1>
        <p className="mt-2 text-sm text-red-800 dark:text-red-200">
          Обновите страницу или попробуйте позже. Если проблема повторяется,
          проверьте консоль разработчика.
        </p>
        <button
          type="button"
          onClick={reset}
          className="mt-6 inline-flex min-h-11 items-center justify-center rounded-full bg-red-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-red-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-500 dark:bg-red-200 dark:text-red-950 dark:hover:bg-red-100"
        >
          Попробовать снова
        </button>
      </div>
    </div>
  );
}
