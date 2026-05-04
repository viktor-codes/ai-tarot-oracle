import { useCallback, useEffect, useRef, useState } from "react";

import { ApiUserError, toApiUserError } from "@/src/lib/api-user-error";
import { requestDraw, requestReading } from "@/src/lib/tarot-api";
import type { ReadingResponse, ThreeCardSpread } from "@/src/lib/tarot-contracts";

export type TarotFlowState =
  | { kind: "idle" }
  | { kind: "drawing" }
  | { kind: "draw_error"; message: string }
  | { kind: "ready"; cards: ThreeCardSpread }
  | { kind: "reading_loading"; cards: ThreeCardSpread; question: string }
  | {
      kind: "reading_error";
      message: string;
      cards: ThreeCardSpread;
      question: string;
    }
  | { kind: "done"; cards: ThreeCardSpread; reading: ReadingResponse };

function errorMessage(err: unknown): string {
  if (err instanceof ApiUserError) {
    return err.message;
  }
  return toApiUserError(err).message;
}

export function useTarotReadingFlow() {
  const [state, setState] = useState<TarotFlowState>({ kind: "idle" });
  const stateRef = useRef(state);
  useEffect(() => {
    stateRef.current = state;
  }, [state]);

  const startDraw = useCallback(async () => {
    setState({ kind: "drawing" });
    try {
      const data = await requestDraw();
      setState({ kind: "ready", cards: data.cards });
    } catch (err) {
      setState({ kind: "draw_error", message: errorMessage(err) });
    }
  }, []);

  const submitReading = useCallback(
    async (question: string, cards: ThreeCardSpread) => {
      setState({ kind: "reading_loading", cards, question });
      try {
        const reading = await requestReading({ question, cards });
        setState({ kind: "done", cards, reading });
      } catch (err) {
        setState({
          kind: "reading_error",
          message: errorMessage(err),
          cards,
          question,
        });
      }
    },
    [],
  );

  const retryReading = useCallback(async () => {
    const current = stateRef.current;
    if (current.kind !== "reading_error") {
      return;
    }
    const { cards, question } = current;
    setState({ kind: "reading_loading", cards, question });
    try {
      const reading = await requestReading({ question, cards });
      setState({ kind: "done", cards, reading });
    } catch (err) {
      setState({
        kind: "reading_error",
        message: errorMessage(err),
        cards,
        question,
      });
    }
  }, []);

  const reset = useCallback(() => {
    setState({ kind: "idle" });
  }, []);

  return { state, startDraw, submitReading, retryReading, reset };
}
