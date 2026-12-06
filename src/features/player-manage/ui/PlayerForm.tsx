"use client";

import { useActionState, useRef } from "react";
import type {
  PlayerFormAction,
  PlayerFormState,
} from "../actions/playerActions";
import { hasDuplicatePlayer } from "../model/playerValidation";
import type { PlayerDraft } from "../model/playerDraft";
import type { Player } from "@/entities/player";
import { usePlayerFormState } from "@/features/player-manage/model/usePlayerFormState";
import { FormSubmitButton, TextField } from "@/shared/ui";
import { PlayerPositionFields } from "./PlayerPositionFields";

type PlayerFormProps = {
  id?: string;
  action: PlayerFormAction;
  onSuccess?: (player: Player) => void;
  player?: Player;
  initialValues?: PlayerDraft;
  players?: Player[];
};

/**
 * 선수 생성과 수정을 함께 처리하는 공통 폼 컴포넌트입니다.
 *
 * 생성 모드에서는 빈 값을 입력받고, 수정 모드에서는 전달받은 선수 정보를
 * 초기값으로 사용합니다. 우선순위는 명단에서 관리하므로 이 폼에서는
 * 입력받지 않습니다.
 */
export function PlayerForm({
  id,
  action,
  onSuccess,
  player,
  initialValues,
  players = [],
}: PlayerFormProps) {
  const form = usePlayerFormState({ player, initialValues });
  const formRef = useRef<HTMLFormElement>(null);
  const [state, formAction, isPending] = useActionState(
    async (previous: PlayerFormState, data: FormData) => {
      const result = await action(previous, data);
      if (result.success) {
        form.reset();
        onSuccess?.(result.player);
        requestAnimationFrame(() =>
          formRef.current
            ?.querySelector<HTMLInputElement>('[name="name"]')
            ?.focus(),
        );
      }
      return result;
    },
    {},
  );

  const duplicate = hasDuplicatePlayer(
    players,
    form.name,
    form.playerNumber,
    player?.id,
  );

  return (
    <form
      ref={formRef}
      id={id}
      action={formAction}
      className="flex flex-col gap-4"
    >
      <fieldset disabled={isPending} className="flex min-w-0 flex-col gap-4">
        <p className="text-muted text-xs">
          <span className="text-mismatch" aria-hidden="true">
            *
          </span>{" "}
          필수 입력
        </p>
        {player ? <input type="hidden" name="id" value={player.id} /> : null}

        <TextField
          name="name"
          required
          autoFocus
          value={form.name}
          onChange={(event) => form.setName(event.target.value)}
          placeholder="홍길동"
          label={
            <>
              이름{" "}
              <span className="text-mismatch" aria-hidden="true">
                *
              </span>
            </>
          }
          error={state.errors?.name?.[0]}
        />
        <TextField
          name="playerNumber"
          type="number"
          inputMode="numeric"
          min={0}
          max={99}
          value={form.playerNumber}
          onChange={(event) => form.setPlayerNumber(event.target.value)}
          placeholder="예: 10"
          label="등번호"
          error={state.errors?.playerNumber?.[0]}
        />

        <PlayerPositionFields
          mainPosition={form.mainPosition}
          mainPositionError={state.errors?.mainPosition?.[0]}
          onMainPositionChange={form.handleMainPositionChange}
          onSubPositionChange={form.handleSubPositionChange}
          subPositionError={state.errors?.subPositions?.[0]}
          subPositions={form.subPositions}
        />

        {state.message && !state.success ? (
          <p className="text-mismatch rounded-lg bg-orange-50 px-3 py-2 text-sm">
            {state.message}
          </p>
        ) : null}

        {duplicate && (
          <label
            key={`${form.name}:${form.playerNumber}`}
            className="rounded-lg bg-amber-50 p-3 text-sm text-amber-900"
          >
            같은 이름과 등번호의 선수가 있어요.
            <span className="mt-2 flex items-center gap-2">
              <input type="checkbox" required className="checkbox-primary" />
              확인했어요. 새 선수로 등록할게요.
            </span>
          </label>
        )}
        <FormSubmitButton
          className="mt-2 w-full"
          disabled={!form.canSubmit}
          variant="dark"
          pendingLabel="저장 중"
        >
          {player ? "변경사항 저장" : "등록하기"}
        </FormSubmitButton>
      </fieldset>
    </form>
  );
}
