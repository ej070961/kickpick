"use client";

import { useState } from "react";
import {
  closestCenter,
  DndContext,
  KeyboardSensor,
  PointerSensor,
  TouchSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from "@dnd-kit/core";
import {
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import type { PlayerPriorities } from "../model/usePlayerPriorities";
import { PlayerPrioritySaveButton } from "./PlayerPrioritySaveButton";
import { SortablePlayerCard } from "./SortablePlayerCard";

type PlayerPriorityListProps = {
  priorities: PlayerPriorities;
  highlightedPlayerId?: string | null;
};

/**
 * 선수 목록과 우선순위 정렬을 함께 제공하는 관리 보드입니다.
 *
 * `@dnd-kit`의 포인터, 터치, 키보드 센서를 함께 사용해 데스크탑과 모바일에서
 * 동일한 카드 순서 변경 경험을 제공합니다. 변경한 순서는 저장 버튼으로 서버에
 * 반영합니다.
 */
export function PlayerPriorityList({
  priorities,
  highlightedPlayerId,
}: PlayerPriorityListProps) {
  const [search, setSearch] = useState("");
  const {
    playerIds,
    orderedPlayers,
    isPending,
    statusMessage,
    movePlayer,
    handleSave,
  } = priorities;
  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 6 },
    }),
    useSensor(TouchSensor, {
      activationConstraint: { delay: 120, tolerance: 8 },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    }),
  );
  const keyword = search.trim().toLowerCase();
  const visiblePlayers = orderedPlayers.filter(
    (player) =>
      !keyword ||
      player.name.toLowerCase().includes(keyword) ||
      String(player.playerNumber ?? "") === keyword,
  );

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event;

    if (!over || active.id === over.id) return;

    const oldIndex = playerIds.indexOf(String(active.id));
    const newIndex = playerIds.indexOf(String(over.id));

    if (oldIndex >= 0 && newIndex >= 0) {
      movePlayer(oldIndex, newIndex);
    }
  }

  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <div className="flex flex-wrap items-center gap-2">
          <input
            type="search"
            aria-label="선수 검색"
            placeholder="이름 또는 등번호 검색"
            value={search}
            disabled={isPending}
            onChange={(event) => setSearch(event.target.value)}
            className="player-roster-search min-h-11 min-w-40 flex-1 rounded-lg border px-3 text-sm disabled:opacity-60"
          />
          <div className="hidden lg:block">
            <PlayerPrioritySaveButton
              isPending={isPending}
              onSave={handleSave}
            />
          </div>
        </div>
        <p role="status" className="min-h-5 text-xs leading-5 text-slate-600">
          {statusMessage ??
            (keyword
              ? "순서를 바꾸려면 검색어를 지워 주세요."
              : "숫자가 작을수록 자동 배치에서 먼저 고려돼요.")}
        </p>
      </div>
      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragEnd={handleDragEnd}
      >
        <SortableContext
          items={playerIds}
          strategy={verticalListSortingStrategy}
        >
          <ol className="space-y-2">
            {visiblePlayers.map((player) => (
              <SortablePlayerCard
                key={player.id}
                player={player}
                isHighlighted={player.id === highlightedPlayerId}
                rank={playerIds.indexOf(player.id) + 1}
                isPending={isPending}
                isSortDisabled={!!keyword}
                onMoveUp={
                  playerIds.indexOf(player.id) > 0
                    ? () =>
                        movePlayer(
                          playerIds.indexOf(player.id),
                          playerIds.indexOf(player.id) - 1,
                        )
                    : undefined
                }
                onMoveDown={
                  playerIds.indexOf(player.id) < playerIds.length - 1
                    ? () =>
                        movePlayer(
                          playerIds.indexOf(player.id),
                          playerIds.indexOf(player.id) + 1,
                        )
                    : undefined
                }
              />
            ))}
          </ol>
          {visiblePlayers.length === 0 && (
            <p className="text-muted py-8 text-center text-sm">
              일치하는 선수가 없어요.
            </p>
          )}
        </SortableContext>
      </DndContext>
    </div>
  );
}
