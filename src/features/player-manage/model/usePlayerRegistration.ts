"use client";

import { useRef, useState } from "react";
import type { Player } from "@/entities/player";
import { createPlayer, type PlayerFormState } from "../actions/playerActions";
import { getPlayerInputIssue } from "../lib/getPlayerInputIssue";
import { parsePlayerInput } from "../lib/parsePlayerInput";
import type { PlayerEntryMode } from "./playerEntryMode";
import { usePlayerSave } from "./usePlayerSave";

type RegistrationInput = {
  mode: PlayerEntryMode;
  inputText: string;
  correction: (ReturnType<typeof parsePlayerInput> & { source: string }) | null;
  message: string;
};

/** 입력·보완·초기화는 화면 상태로, 요청 진행 여부는 저장 훅으로 관리합니다. */
export const usePlayerRegistration = (
  players: Player[],
  onRegistered?: (player: Player) => void,
) => {
  const [input, setInput] = useState<RegistrationInput>(INITIAL_INPUT);
  // 서버 명단 props가 갱신되기 전에도 방금 등록한 선수의 중복을 확인합니다.
  const lastRegisteredRef = useRef<Player | null>(null);
  const { save, isPending } = usePlayerSave(createPlayer);

  const registerPlayer = async (previous: PlayerFormState, data: FormData) => {
    const result = await save(previous, data);
    if (result.success) {
      lastRegisteredRef.current = result.player;
      setInput((current) => ({ ...INITIAL_INPUT, mode: current.mode }));
      onRegistered?.(result.player);
    }
    return result;
  };

  const changeInput = (inputText: string) => {
    setInput((current) => ({ ...current, inputText }));
  };

  const changeMode = (mode: PlayerEntryMode) => {
    setInput({ ...INITIAL_INPUT, mode });
  };

  const submitForm = async (previous: PlayerFormState, data: FormData) => {
    const { correction } = input;
    const needsAcknowledgement =
      correction &&
      (correction.unresolved.length > 0 || correction.hasMultipleNumbers);
    if (needsAcknowledgement && data.get("acknowledged") !== "on") {
      return { message: "확인이 필요한 내용을 확인해 주세요." };
    }
    return registerPlayer(previous, data);
  };

  const submitQuickInput = async () => {
    if (!input.inputText.trim() || isPending) return;

    const parsed = parsePlayerInput(input.inputText);
    const lastRegistered = lastRegisteredRef.current;
    const knownPlayers =
      lastRegistered &&
      !players.some((player) => player.id === lastRegistered.id)
        ? [...players, lastRegistered]
        : players;
    const issue = getPlayerInputIssue(parsed, knownPlayers);
    if (issue) {
      setInput((current) => ({
        ...current,
        correction: { ...parsed, source: input.inputText },
        message: issue,
      }));
      return;
    }

    const data = new FormData();
    data.set("name", parsed.draft.name);
    data.set("playerNumber", parsed.draft.playerNumber);
    data.set("mainPosition", parsed.draft.mainPosition);
    parsed.draft.subPositions.forEach((position) =>
      data.append("subPositions", position),
    );

    setInput((current) => ({ ...current, correction: null, message: "" }));
    const result = await registerPlayer({}, data);
    if (!result.success) {
      setInput((current) => ({
        ...current,
        message: result.message ?? "등록 정보를 확인하고 다시 시도해 주세요.",
      }));
    }
  };

  return {
    ...input,
    isPending,
    changeInput,
    changeMode,
    submitForm,
    submitQuickInput,
  };
};

const INITIAL_INPUT: RegistrationInput = {
  mode: "quick",
  inputText: "",
  correction: null,
  message: "",
};
