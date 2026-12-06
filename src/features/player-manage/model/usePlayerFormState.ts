"use client";

import { useState } from "react";
import type { Player } from "@/entities/player";
import type { PlayerPositionCode } from "@/entities/position";

import type { PlayerDraft } from "./playerDraft";

type Options = {
  player?: Player;
  initialValues?: PlayerDraft;
};

/**
 * 선수 생성/수정 폼의 입력 상태와 주/부 포지션 연동 규칙을 관리합니다.
 */
export function usePlayerFormState({ player, initialValues }: Options) {
  const [name, setName] = useState(initialValues?.name ?? player?.name ?? "");
  const [playerNumber, setPlayerNumber] = useState(
    initialValues?.playerNumber ?? player?.playerNumber?.toString() ?? "",
  );
  const [mainPosition, setMainPosition] = useState<PlayerPositionCode | "">(
    initialValues?.mainPosition ?? player?.mainPosition ?? "",
  );
  const [subPositions, setSubPositions] = useState<Set<PlayerPositionCode>>(
    () => new Set(initialValues?.subPositions ?? player?.subPositions ?? []),
  );

  function handleMainPositionChange(value: PlayerPositionCode | "") {
    setMainPosition(value);
    if (!value) return;

    setSubPositions((current) => {
      if (!current.has(value)) return current;

      const next = new Set(current);
      next.delete(value);
      return next;
    });
  }

  function handleSubPositionChange(
    position: PlayerPositionCode,
    checked: boolean,
  ) {
    setSubPositions((current) => {
      const next = new Set(current);

      if (checked) {
        next.add(position);
      } else {
        next.delete(position);
      }

      return next;
    });
  }

  const reset = () => {
    setName("");
    setPlayerNumber("");
    setMainPosition("");
    setSubPositions(new Set());
  };

  return {
    reset,
    canSubmit: name.trim().length > 0 && Boolean(mainPosition),
    mainPosition,
    name,
    playerNumber,
    setName,
    setPlayerNumber,
    subPositions,
    handleMainPositionChange,
    handleSubPositionChange,
  };
}
