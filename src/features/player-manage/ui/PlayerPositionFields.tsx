"use client";

import { ChevronDown } from "lucide-react";
import {
  getPositionLabel,
  PLAYER_POSITION_CODES,
  type PlayerPositionCode,
} from "@/entities/position";
import { cn } from "@/shared/lib/cn";

type Props = {
  mainPosition: PlayerPositionCode | "";
  mainPositionError?: string;
  onMainPositionChange: (value: PlayerPositionCode | "") => void;
  onSubPositionChange: (position: PlayerPositionCode, checked: boolean) => void;
  subPositionError?: string;
  subPositions: Set<PlayerPositionCode>;
};

/** 주 포지션은 select, 부 포지션은 항상 표시하는 다중 선택 칩으로 편집합니다. */
export const PlayerPositionFields = ({
  mainPosition,
  mainPositionError,
  onMainPositionChange,
  onSubPositionChange,
  subPositionError,
  subPositions,
}: Props) => (
  <>
    <fieldset>
      <legend className="text-foreground text-sm font-medium">
        주 포지션{" "}
        <span className="text-mismatch" aria-hidden="true">
          *
        </span>
      </legend>
      <div className="relative mt-2">
        <select
          name="mainPosition"
          required
          aria-label="주 포지션"
          value={mainPosition}
          onChange={(event) =>
            onMainPositionChange(event.target.value as PlayerPositionCode | "")
          }
          className={cn(
            "border-border bg-card focus:border-primary min-h-11 w-full appearance-none rounded-lg border px-3 pr-10 text-sm font-semibold transition outline-none",
            mainPosition ? "text-foreground" : "text-muted",
          )}
        >
          <option value="" disabled>
            포지션 선택
          </option>
          {PLAYER_POSITION_CODES.map((position) => (
            <option key={position} value={position}>
              {getPositionLabel(position).selectLabel}
            </option>
          ))}
        </select>
        <ChevronDown
          size={18}
          aria-hidden="true"
          className="text-muted pointer-events-none absolute top-1/2 right-3 -translate-y-1/2"
        />
      </div>
      {mainPositionError && (
        <p className="text-mismatch mt-1 text-xs">{mainPositionError}</p>
      )}
    </fieldset>
    <fieldset>
      <legend className="text-foreground text-sm font-medium">부 포지션</legend>
      <div className="mt-2 grid grid-cols-4 gap-2">
        {PLAYER_POSITION_CODES.map((position) => {
          const disabled = position === mainPosition;
          const checked = !disabled && subPositions.has(position);
          return (
            <label
              key={position}
              title={getPositionLabel(position).description}
              className={cn(
                "border-border relative flex min-h-11 items-center justify-center rounded-lg border text-sm font-semibold transition",
                disabled
                  ? "bg-surface text-muted cursor-not-allowed opacity-50"
                  : "cursor-pointer",
                checked
                  ? "border-primary bg-mint-surface text-foreground"
                  : "bg-card text-slate-600",
              )}
            >
              <input
                type="checkbox"
                name="subPositions"
                value={position}
                checked={checked}
                disabled={disabled}
                onChange={(event) =>
                  onSubPositionChange(position, event.target.checked)
                }
                aria-label={`${position} ${getPositionLabel(position).description}`}
                className="peer sr-only"
              />
              <span className="peer-focus-visible:outline-primary pointer-events-none absolute inset-0 rounded-lg peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2" />
              {position}
            </label>
          );
        })}
      </div>
      {subPositionError && (
        <p className="text-mismatch mt-1 text-xs">{subPositionError}</p>
      )}
    </fieldset>
  </>
);
