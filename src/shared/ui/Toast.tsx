"use client";

import { useCallback, useEffect, useRef, type ReactNode } from "react";
import { X } from "lucide-react";
import { cn } from "@/shared/lib/cn";

type Props = {
  message: string;
  description?: ReactNode;
  action?: { label: string; onClick: () => void };
  duration?: number;
  className?: string;
  onDismiss: () => void;
};

/** 작업 결과와 후속 액션을 표시하며 포커스·마우스 조작 중 자동 닫힘을 멈춥니다. */
export const Toast = ({
  message,
  description,
  action,
  duration = 3500,
  className,
  onDismiss,
}: Props) => {
  const timeout = useRef<ReturnType<typeof setTimeout> | null>(null);
  const stopTimer = useCallback(() => {
    if (timeout.current) clearTimeout(timeout.current);
  }, []);
  const startTimer = useCallback(() => {
    stopTimer();
    timeout.current = setTimeout(onDismiss, duration);
  }, [duration, onDismiss, stopTimer]);
  useEffect(() => {
    startTimer();
    return stopTimer;
  }, [message, startTimer, stopTimer]);
  return (
    <div
      role="status"
      aria-live="polite"
      className={cn(
        "bg-foreground text-background fixed bottom-4 left-1/2 z-50 flex w-max max-w-[calc(100vw-2rem)] -translate-x-1/2 items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium shadow-lg",
        className,
      )}
      onMouseEnter={stopTimer}
      onMouseLeave={startTimer}
      onFocusCapture={stopTimer}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) startTimer();
      }}
    >
      <div className="min-w-0">
        <p>{message}</p>
        {description && (
          <p className="mt-1 text-xs text-white/80">{description}</p>
        )}
      </div>
      {action && (
        <button
          type="button"
          onClick={action.onClick}
          className="text-mint-surface min-h-11 shrink-0 px-2 font-semibold"
        >
          {action.label}
        </button>
      )}
      <button
        type="button"
        aria-label="알림 닫기"
        onClick={onDismiss}
        className="flex size-9 shrink-0 items-center justify-center rounded opacity-80 transition hover:opacity-100"
      >
        <X size={16} aria-hidden="true" />
      </button>
    </div>
  );
};
