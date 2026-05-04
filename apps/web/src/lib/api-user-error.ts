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
