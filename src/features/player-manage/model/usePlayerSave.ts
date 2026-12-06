"use client";

import { useRef, useState } from "react";
import type {
  PlayerFormAction,
  PlayerFormState,
} from "../actions/playerActions";

/** 저장 상태·예외 처리·동기 중복 제출 잠금을 한 곳에서 관리합니다. */
export const usePlayerSave = (action: PlayerFormAction) => {
  const [isPending, setIsPending] = useState(false);
  const inFlight = useRef(false);
  const save = async (
    previous: PlayerFormState,
    data: FormData,
  ): Promise<PlayerFormState> => {
    if (inFlight.current) return { message: "저장 처리 중이에요." };
    inFlight.current = true;
    setIsPending(true);
    try {
      return await action(previous, data);
    } catch {
      return { message: "저장하지 못했어요. 다시 시도해 주세요." };
    } finally {
      inFlight.current = false;
      setIsPending(false);
    }
  };
  return { save, isPending };
};
