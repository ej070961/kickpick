"use client";

import { useActionState } from "react";
import type { Player } from "@/entities/player";
import { Button, ConfirmDialog } from "@/shared/ui";
import { deletePlayer } from "../actions/playerActions";
import { FormSubmitButton } from "@/shared/ui";

type Props = { player: Player; isOpen: boolean; onClose: () => void };

/** 삭제 확인과 실패 안내를 표시하고 처리 중 중복 조작을 막습니다. */
export const PlayerDeleteDialog = ({ player, isOpen, onClose }: Props) => {
  const [state, formAction, isPending] = useActionState(
    async (
      previous: Awaited<ReturnType<typeof deletePlayer>>,
      data: FormData,
    ) => {
      try {
        return await deletePlayer(previous, data);
      } catch {
        return { message: "삭제하지 못했어요. 다시 시도해 주세요." };
      }
    },
    {},
  );
  return (
    <ConfirmDialog
      title={`${player.name} 선수를 삭제할까요?`}
      description="이미 만들어진 경기 기록은 그대로 유지됩니다."
      isOpen={isOpen && !state.success}
      onClose={() => {
        if (!isPending) onClose();
      }}
      isPending={isPending}
    >
      <form action={formAction} className="space-y-4">
        <input type="hidden" name="id" value={player.id} />
        {state.message && !state.success && (
          <p
            role="alert"
            className="text-mismatch rounded-lg bg-orange-50 px-3 py-2 text-sm"
          >
            {state.message}
          </p>
        )}
        <div className="flex justify-end gap-2">
          <Button variant="secondary" disabled={isPending} onClick={onClose}>
            취소
          </Button>
          <FormSubmitButton pendingLabel="삭제 중" variant="dangerSolid">
            삭제
          </FormSubmitButton>
        </div>
      </form>
    </ConfirmDialog>
  );
};
