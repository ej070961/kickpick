"use client";

import { useMemo, useState, useTransition } from "react";
import { arrayMove } from "@dnd-kit/sortable";
import type { Player } from "@/entities/player";
import { updatePlayerPriorities } from "../actions/priorityActions";

export type PlayerPriorities = ReturnType<typeof usePlayerPriorities>;

/** 명단과 하단 CTA가 같은 순서 초안·저장 상태를 사용하도록 관리합니다. */
export const usePlayerPriorities = (players: Player[]) => {
  const [draftPlayerIds, setDraftPlayerIds] = useState<string[] | null>(null);
  const [isPending, startTransition] = useTransition();
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const latestPlayerIds = useMemo(
    () => players.map((player) => player.id),
    [players],
  );
  const playerIds = useMemo(
    () =>
      draftPlayerIds
        ? mergeLatestPlayerIdsPreservingOrder(draftPlayerIds, latestPlayerIds)
        : latestPlayerIds,
    [draftPlayerIds, latestPlayerIds],
  );
  const orderedPlayers = useMemo(() => {
    const playersById = new Map(players.map((player) => [player.id, player]));

    return playerIds.flatMap((playerId) => {
      const player = playersById.get(playerId);

      return player ? [player] : [];
    });
  }, [playerIds, players]);

  const movePlayer = (fromIndex: number, toIndex: number) => {
    if (
      isPending ||
      fromIndex === toIndex ||
      fromIndex < 0 ||
      toIndex < 0 ||
      fromIndex >= playerIds.length ||
      toIndex >= playerIds.length
    )
      return;
    const nextIds = arrayMove(playerIds, fromIndex, toIndex);
    setDraftPlayerIds(
      nextIds.some((id, index) => id !== latestPlayerIds[index])
        ? nextIds
        : null,
    );
    setStatusMessage(null);
  };

  const handleSave = () => {
    if (isPending) return;
    if (playerIds.length === 0) {
      setStatusMessage("등록된 선수가 없어요. 선수를 먼저 추가해 주세요.");
      return;
    }
    startTransition(async () => {
      try {
        const result = await updatePlayerPriorities(playerIds);
        setStatusMessage(result.message ?? null);
        if (result.success) {
          setDraftPlayerIds(null);
        }
      } catch {
        setStatusMessage("순서를 저장하지 못했어요. 다시 시도해 주세요.");
      }
    });
  };

  return {
    playerIds,
    orderedPlayers,
    isPending,
    statusMessage,
    movePlayer,
    handleSave,
  };
};

/**
 * 저장 전 드래그 순서를 유지하면서 최신 목록의 ID와 대조합니다.
 * 삭제된 선수 ID는 제외하고 새 선수 ID는 서버 목록 순서대로 마지막에 추가합니다.
 */
function mergeLatestPlayerIdsPreservingOrder(
  currentPlayerIds: string[],
  latestPlayerIds: string[],
) {
  const latestPlayerIdSet = new Set(latestPlayerIds);
  const existingPlayerIds = currentPlayerIds.filter((playerId) =>
    latestPlayerIdSet.has(playerId),
  );
  const existingPlayerIdSet = new Set(existingPlayerIds);
  const addedPlayerIds = latestPlayerIds.filter(
    (playerId) => !existingPlayerIdSet.has(playerId),
  );

  return [...existingPlayerIds, ...addedPlayerIds];
}
