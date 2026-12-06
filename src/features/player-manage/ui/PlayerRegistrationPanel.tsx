"use client";

import { useCallback, useId, useRef, useState } from "react";
import { X } from "lucide-react";
import type { Player } from "@/entities/player";
import { Button, SegmentedControl } from "@/shared/ui";
import { updatePlayer } from "../actions/playerActions";
import { PLAYER_ENTRY_MODES } from "../model/playerEntryMode";
import { usePlayerSave } from "../model/usePlayerSave";
import { usePlayerRegistration } from "../model/usePlayerRegistration";
import { PlayerRegistrationLayout } from "./PlayerRegistrationLayout";
import { PlayerQuickInput } from "./PlayerQuickInput";
import { PlayerForm } from "./PlayerForm";
import { PlayerRegistrationToast } from "./PlayerRegistrationToast";
import { PlayerFormDialog } from "./PlayerFormDialog";

type Props = {
  players: Player[];
  onClose?: () => void;
  onRegistered?: (player: Player) => void;
  presentation?: "panel" | "sheet";
};

/** 정상 입력은 바로 등록하고 보완이 필요한 정보만 폼으로 표시합니다. */
export const PlayerRegistrationPanel = ({
  players,
  onClose,
  onRegistered,
  presentation = "panel",
}: Props) => {
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const formId = useId();
  const [registeredPlayer, setRegisteredPlayer] = useState<Player | null>(null);
  const [editingPlayer, setEditingPlayer] = useState<Player | null>(null);
  const { save: saveEdits, isPending: isEditingPending } =
    usePlayerSave(updatePlayer);
  const focusInput = () =>
    requestAnimationFrame(() => {
      if (inputRef.current) {
        inputRef.current.style.height = "auto";
        inputRef.current.focus();
      }
    });
  const dismissToast = useCallback(() => setRegisteredPlayer(null), []);
  const closeEditor = () => {
    setEditingPlayer(null);
    focusInput();
  };
  const editRegisteredPlayer = () => {
    setEditingPlayer(registeredPlayer);
    setRegisteredPlayer(null);
  };
  const handleRegistered = (player: Player) => {
    setRegisteredPlayer(player);
    onRegistered?.(player);
    focusInput();
  };
  const {
    inputText,
    changeInput,
    correction,
    mode,
    changeMode,
    isPending,
    message,
    submitForm,
    submitQuickInput,
  } = usePlayerRegistration(players, handleRegistered);
  const isManual = mode === "manual";
  const isCloseDisabled = isPending || isEditingPending;
  const requestClose = () => {
    if (isCloseDisabled) return;
    if (editingPlayer) closeEditor();
    else onClose?.();
  };
  return (
    <PlayerRegistrationLayout
      presentation={presentation}
      onClose={requestClose}
      isCloseDisabled={isCloseDisabled}
      actions={
        onClose && (
          <Button
            variant="ghost"
            className="size-11 px-0"
            aria-label="선수 입력 닫기"
            disabled={isCloseDisabled}
            onClick={requestClose}
          >
            <X size={20} aria-hidden="true" />
          </Button>
        )
      }
    >
      <fieldset disabled={isPending} className="min-w-0">
        <SegmentedControl
          label="선수 입력 방식"
          className="mb-4"
          value={mode}
          options={PLAYER_ENTRY_MODES}
          disabled={isPending}
          onValueChange={changeMode}
        />
        {!isManual && (
          <PlayerQuickInput
            raw={inputText}
            inputRef={inputRef}
            onChange={changeInput}
            onSubmit={submitQuickInput}
            isPending={isPending}
          />
        )}
        {message && (
          <p role="alert" className="text-mismatch mt-3 text-sm">
            {message}
          </p>
        )}
        {correction &&
          (correction.unresolved.length > 0 ||
            correction.hasMultipleNumbers) && (
            <div className="my-3 rounded-lg bg-amber-50 p-3 text-sm text-amber-900">
              {correction.unresolved.length > 0 && (
                <p>확인하지 못한 내용: {correction.unresolved.join(", ")}</p>
              )}
              {correction.hasMultipleNumbers && (
                <p>등번호가 여러 개예요. 사용할 번호를 입력해 주세요.</p>
              )}
              <label
                key={`${mode}:${correction?.source ?? ""}`}
                className="mt-2 flex items-center gap-2"
              >
                <input
                  name="acknowledged"
                  form={formId}
                  required
                  type="checkbox"
                  className="checkbox-primary"
                />
                필요한 정보를 반영하고 확인했어요.
              </label>
            </div>
          )}
        {(isManual || correction) && (
          <div className="border-border mt-3 border-t pt-4">
            <PlayerForm
              key={`${mode}:${correction?.source ?? ""}`}
              id={formId}
              action={submitForm}
              initialValues={correction?.draft}
              players={players}
            />
          </div>
        )}
      </fieldset>
      {registeredPlayer && (
        <PlayerRegistrationToast
          player={registeredPlayer}
          inSheet={presentation === "sheet"}
          onEdit={editRegisteredPlayer}
          onDismiss={dismissToast}
        />
      )}
      {editingPlayer && (
        <PlayerFormDialog
          action={saveEdits}
          player={editingPlayer}
          title="선수 편집"
          isOpen
          onClose={closeEditor}
          isPending={isEditingPending}
        />
      )}
    </PlayerRegistrationLayout>
  );
};
