"use client";

import { useId, useRef, useState } from "react";
import { Ellipsis, Pencil, Trash2 } from "lucide-react";
import type { Player } from "@/entities/player";
import { Button } from "@/shared/ui";
import { updatePlayer } from "../actions/playerActions";
import { usePlayerSave } from "../model/usePlayerSave";
import { PlayerDeleteDialog } from "./PlayerDeleteDialog";
import { PlayerFormDialog } from "./PlayerFormDialog";

type Props = { player: Player; disabled?: boolean };

/** 선수의 편집·삭제는 더보기 안에 모으고 대화창은 메뉴와 별도로 표시합니다. */
export const PlayerActionsMenu = ({ player, disabled }: Props) => {
  const id = useId();
  const { save, isPending } = usePlayerSave(updatePlayer);
  const popover = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ top: 0, left: 0 });
  const [dialog, setDialog] = useState<"edit" | "delete" | null>(null);
  const openDialog = (next: "edit" | "delete") => {
    popover.current?.hidePopover();
    setDialog(next);
  };
  return (
    <>
      <Button
        variant="ghost"
        className="size-11 shrink-0 px-0"
        aria-label={`${player.name} 관리 메뉴`}
        disabled={disabled}
        popoverTarget={id}
        onClick={(event) => {
          const rect = event.currentTarget.getBoundingClientRect();
          setPosition({
            top: Math.max(
              8,
              Math.min(rect.bottom + 4, window.innerHeight - 112),
            ),
            left: Math.max(
              8,
              Math.min(rect.right - 160, window.innerWidth - 168),
            ),
          });
        }}
      >
        <Ellipsis size={20} aria-hidden="true" />
      </Button>
      <div
        id={id}
        ref={popover}
        popover="auto"
        aria-label={`${player.name} 관리`}
        style={position}
        className="border-border bg-card fixed inset-auto m-0 w-40 rounded-lg border p-1 shadow-md"
      >
        <Button
          variant="ghost"
          className="w-full justify-start"
          leftIcon={<Pencil size={16} aria-hidden="true" />}
          onClick={() => openDialog("edit")}
        >
          편집
        </Button>
        <Button
          variant="ghost"
          className="text-mismatch w-full justify-start"
          leftIcon={<Trash2 size={16} aria-hidden="true" />}
          onClick={() => openDialog("delete")}
        >
          삭제
        </Button>
      </div>
      {dialog === "edit" && (
        <PlayerFormDialog
          action={save}
          isPending={isPending}
          player={player}
          title="선수 편집"
          isOpen
          onClose={() => setDialog(null)}
        />
      )}
      {dialog === "delete" && (
        <PlayerDeleteDialog
          player={player}
          isOpen
          onClose={() => setDialog(null)}
        />
      )}
    </>
  );
};
