"use client";

import { useId, type ReactNode } from "react";
import { cn } from "@/shared/lib/cn";

type Props<T extends string> = {
  label: string;
  value: T;
  options: readonly { value: T; label: ReactNode; disabled?: boolean }[];
  onValueChange?: (value: T) => void;
  disabled?: boolean;
  className?: string;
};

/** 단일 선택과 키보드 조작은 네이티브 radio로 제공하고 도메인 전환 정책은 호출자가 처리합니다. */
export const SegmentedControl = <T extends string>({
  label,
  value,
  options,
  onValueChange,
  disabled = false,
  className,
}: Props<T>) => {
  const name = useId();
  return (
    <div
      role="radiogroup"
      aria-label={label}
      className={cn("bg-surface flex gap-1 rounded-lg p-1", className)}
    >
      {options.map((option) => (
        <label
          key={option.value}
          className={cn(
            "relative flex min-h-11 min-w-0 flex-1 items-center justify-center rounded-md px-3 text-sm",
            value === option.value
              ? "bg-card text-foreground font-semibold shadow-sm"
              : "font-medium text-slate-600",
            disabled || option.disabled ? "cursor-default" : "cursor-pointer",
          )}
        >
          <input
            type="radio"
            name={name}
            value={option.value}
            checked={value === option.value}
            disabled={disabled || option.disabled}
            onChange={() => {
              if (value !== option.value) onValueChange?.(option.value);
            }}
            className="peer sr-only"
          />
          <span
            aria-hidden="true"
            className="peer-focus-visible:outline-primary pointer-events-none absolute inset-0 rounded-md peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2"
          />
          {option.label}
        </label>
      ))}
    </div>
  );
};
