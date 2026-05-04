const MAX_DETAIL_LENGTH = 400;

function truncateDetail(text: string): string {
  const t = text.trim();
  if (t.length <= MAX_DETAIL_LENGTH) {
    return t;
  }
  return `${t.slice(0, MAX_DETAIL_LENGTH)}…`;
}

/**
 * Extracts human-readable `detail` from FastAPI JSON error bodies.
 * Returns null if the body is not FastAPI-shaped JSON.
 */
export function parseFastApiDetailJson(bodyText: string): string | null {
  try {
    const parsed: unknown = JSON.parse(bodyText);
    if (parsed == null || typeof parsed !== "object") {
      return null;
    }
    const detail = (parsed as { detail?: unknown }).detail;
    if (typeof detail === "string" && detail.trim() !== "") {
      return truncateDetail(detail);
    }
    if (Array.isArray(detail)) {
      const parts: string[] = [];
      for (const item of detail) {
        if (item != null && typeof item === "object" && "msg" in item) {
          const msg = (item as { msg?: unknown }).msg;
          if (typeof msg === "string" && msg.trim() !== "") {
            parts.push(msg.trim());
          }
        }
        if (parts.length >= 4) {
          break;
        }
      }
      if (parts.length > 0) {
        return truncateDetail(parts.join(" "));
      }
    }
    return null;
  } catch {
    return null;
  }
}

function statusToRuMessage(status: number): string {
  if (status === 422) {
    return "Данные запроса отклонены. Попробуйте заново вытянуть карты.";
  }
  if (status === 502 || status === 503) {
    return "Сервис временно недоступен. Попробуйте через минуту.";
  }
  if (status >= 500) {
    return "На стороне сервера произошла ошибка. Попробуйте позже.";
  }
  if (status === 404) {
    return "Запрошенный ресурс не найден. Проверьте адрес API.";
  }
  if (status >= 400) {
    return "Запрос не выполнен. Проверьте вопрос и настройки подключения.";
  }
  return "Не удалось обработать ответ сервера.";
}

/**
 * Error safe to display to end users (Russian copy, no stack traces).
 */
export class ApiUserError extends Error {
  readonly code: "network" | "timeout" | "http" | "parse" | "config";

  constructor(
    message: string,
    code: ApiUserError["code"] = "network",
    options?: ErrorOptions,
  ) {
    super(message, options);
    this.name = "ApiUserError";
    this.code = code;
  }

  static fromHttpStatus(status: number): ApiUserError {
    return new ApiUserError(statusToRuMessage(status), "http");
  }

  /**
   * Uses JSON `detail` from FastAPI when present; otherwise falls back to status copy.
   */
  static fromHttpResponse(status: number, bodyText: string): ApiUserError {
    const fromDetail = parseFastApiDetailJson(bodyText);
    if (fromDetail != null) {
      return new ApiUserError(fromDetail, "http");
    }
    return ApiUserError.fromHttpStatus(status);
  }

  static timeout(): ApiUserError {
    return new ApiUserError(
      "Превышено время ожидания. Проверьте сеть и попробуйте снова.",
      "timeout",
    );
  }

  static notConfigured(): ApiUserError {
    return new ApiUserError(
      "Не задан NEXT_PUBLIC_API_URL. Добавьте его в .env.local.",
      "config",
    );
  }

  static badJson(): ApiUserError {
    return new ApiUserError(
      "Ответ сервера имеет неверный формат.",
      "parse",
    );
  }

  static offline(): ApiUserError {
    return new ApiUserError(
      "Не удалось подключиться к серверу. Проверьте интернет и что API запущен.",
      "network",
    );
  }
}

export function toApiUserError(error: unknown): ApiUserError {
  if (error instanceof ApiUserError) {
    return error;
  }
  if (error instanceof TypeError) {
    return ApiUserError.offline();
  }
  return new ApiUserError(
    "Произошла непредвиденная ошибка. Попробуйте ещё раз.",
    "network",
    { cause: error },
  );
}
