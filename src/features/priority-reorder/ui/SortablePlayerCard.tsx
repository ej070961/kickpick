"use client";

import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { ArrowUp, ArrowDown, GripVertical } from "lucide-react";
import { Button } from "@/shared/ui";
import { cn } from "@/shared/lib/cn";
import { PlayerCardLayout, type Player } from "@/entities/player";
import { getPositionLabel } from "@/entities/position";
import { PlayerActionsMenu } from "@/features/player-manage/ui/PlayerActionsMenu";

type Props = {
  player: Player;
  rank: number;
  isPending?: boolean;
  isHighlighted?: boolean;
  isSortDisabled?: boolean;
  onMoveUp?: () => void;
  onMoveDown?: () => void;
};

/**
 * 드래그 가능한 선수 관리 카드입니다.
 */
export function SortablePlayerCard({
  player,
  rank,
  isPending = false,
  isHighlighted = false,
  isSortDisabled = false,
  onMoveUp,
  onMoveDown,
}: Props) {
  const { attributes, listeners, setNodeRef, transform, transition } =
    useSortable({
      id: player.id,
      disabled: isPending || isSortDisabled,
    });
  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <PlayerCardLayout
      ref={setNodeRef}
      style={style}
      className={cn(
        isPending && "opacity-60",
        isHighlighted && "bg-mint-surface/40 border-primary/50",
      )}
    >
      <DragHandle
        dragAttributes={attributes}
        dragListeners={listeners}
        playerName={player.name}
        disabled={isPending || isSortDisabled}
      />

      <span
        aria-label={`배치 우선순위 ${rank}`}
        title={`배치 우선순위 ${rank}`}
        className="bg-mint-surface text-foreground flex size-10 shrink-0 items-center justify-center rounded-lg text-lg font-bold tabular-nums"
      >
        {rank}
      </span>
      <div className="min-w-0 flex-1">
        <PlayerName player={player} />
        <PlayerPositions player={player} />
      </div>
      <div className="flex shrink-0 items-center gap-0.5">
        <div className="flex flex-col lg:hidden">
          <Button
            variant="ghost"
            className="h-11 w-9 px-0"
            disabled={!onMoveUp || isPending || isSortDisabled}
            onClick={onMoveUp}
            aria-label={`${player.name} 위로 이동`}
          >
            <ArrowUp size={16} aria-hidden="true" />
          </Button>
          <Button
            variant="ghost"
            className="h-11 w-9 px-0"
            disabled={!onMoveDown || isPending || isSortDisabled}
            onClick={onMoveDown}
            aria-label={`${player.name} 아래로 이동`}
          >
            <ArrowDown size={16} aria-hidden="true" />
          </Button>
        </div>
        <PlayerActionsMenu player={player} disabled={isPending} />
      </div>
    </PlayerCardLayout>
  );
}

type DragHandleProps = {
  dragAttributes: ReturnType<typeof useSortable>["attributes"];
  dragListeners: ReturnType<typeof useSortable>["listeners"];
  playerName: string;
  disabled?: boolean;
};

function DragHandle({
  dragAttributes,
  dragListeners,
  playerName,
  disabled,
}: DragHandleProps) {
  return (
    <button
      type="button"
      disabled={disabled}
      className="text-muted hover:bg-surface hover:text-foreground hidden size-11 shrink-0 touch-none items-center justify-center rounded-lg transition disabled:opacity-40 lg:flex"
      aria-label={`${playerName} 순위 드래그`}
      {...dragAttributes}
      {...dragListeners}
    >
      <GripVertical size={18} aria-hidden="true" />
    </button>
  );
}

function PlayerName({ player }: { player: Player }) {
  return (
    <div className="flex min-w-0 flex-wrap items-center gap-2">
      <p className="text-foreground min-w-0 text-base leading-6 font-semibold break-words">
        {player.name}
      </p>
      {player.playerNumber !== null && (
        <span className="text-sm font-medium text-slate-600">
          {player.playerNumber}번
        </span>
      )}
    </div>
  );
}

function PlayerPositions({ player }: { player: Player }) {
  const secondaryPositions = player.subPositions.filter(
    (position) => position !== player.mainPosition,
  );
  const mainPositionLabel = getPositionLabel(player.mainPosition);

  return (
    <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
      <span
        aria-label={`주 포지션 ${player.mainPosition} ${mainPositionLabel.description}`}
        className="bg-mint-surface text-foreground inline-flex items-center rounded-md px-2 py-0.5 text-xs font-semibold"
      >
        {player.mainPosition}
      </span>
      <SecondaryPositionBadges positions={secondaryPositions} />
    </div>
  );
}

function SecondaryPositionBadges({
  positions,
}: {
  positions: Player["subPositions"];
}) {
  if (positions.length === 0) {
    return null;
  }

  return positions.map((position) => (
    <span
      key={position}
      aria-label={`부 포지션 ${position} ${getPositionLabel(position).description}`}
      className="border-border bg-background text-muted rounded-md border px-2 py-0.5 text-xs font-medium"
    >
      {position}
    </span>
  ));
}
