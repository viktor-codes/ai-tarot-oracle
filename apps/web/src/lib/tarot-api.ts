import { ApiUserError } from "@/src/lib/api-user-error";
import {
  DEFAULT_REQUEST_TIMEOUT_MS,
  fetchJson,
} from "@/src/lib/fetch-json";
import { getPublicApiBaseUrl, isApiConfigured } from "@/src/lib/env";
import type {
  DrawCardsResponse,
  ReadingRequest,
  ReadingResponse,
  ThreeCardSpread,
} from "@/src/lib/tarot-contracts";

function assertThreeCards(
  cards: DrawCardsResponse["cards"],
): asserts cards is ThreeCardSpread {
  if (!Array.isArray(cards) || cards.length !== 3) {
    throw new ApiUserError(
      "Сервер вернул некорректное число карт.",
      "parse",
    );
  }
}

export async function requestDraw(): Promise<DrawCardsResponse> {
  if (!isApiConfigured()) {
    throw ApiUserError.notConfigured();
  }
  const base = getPublicApiBaseUrl();
  const data = await fetchJson<DrawCardsResponse>(`${base}/api/draw`, {
    method: "GET",
    timeoutMs: DEFAULT_REQUEST_TIMEOUT_MS,
  });
  assertThreeCards(data.cards);
  return { cards: data.cards };
}

export async function requestReading(
  body: ReadingRequest,
): Promise<ReadingResponse> {
  if (!isApiConfigured()) {
    throw ApiUserError.notConfigured();
  }
  const base = getPublicApiBaseUrl();
  return fetchJson<ReadingResponse>(`${base}/api/reading`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
    timeoutMs: DEFAULT_REQUEST_TIMEOUT_MS,
  });
}
