"use client";

import { useId, type RefObject } from "react";
import { ArrowUp, Info, LoaderCircle } from "lucide-react";
import { Button } from "@/shared/ui";

type Props = {
  raw: string;
  inputRef: RefObject<HTMLTextAreaElement | null>;
  onChange: (value: string) => void;
  onSubmit: () => void;
  isPending?: boolean;
};

/** 입력창 안에 등록 버튼을 두고 상세 도움말은 필요할 때만 표시합니다. */
export const PlayerQuickInput = ({
  raw,
  inputRef,
  onChange,
  onSubmit,
  isPending = false,
}: Props) => {
  const helpId = useId();
  return (
    <>
      <div className="player-quick-input bg-surface focus-within:border-primary flex items-end gap-2 rounded-[28px] border border-transparent p-2 pl-4">
        <textarea
          ref={inputRef}
          rows={1}
          aria-label="선수 정보 빠른 입력"
          aria-describedby={helpId}
          placeholder="홍길동 1 GK LB LWB"
          value={raw}
          className="text-foreground placeholder:text-muted max-h-28 min-h-7 min-w-0 flex-1 resize-none self-center bg-transparent py-1 text-sm leading-6 outline-none"
          onChange={(event) => {
            onChange(event.target.value);
            event.target.style.height = "auto";
            event.target.style.height = `${Math.min(event.target.scrollHeight, 112)}px`;
          }}
          onKeyDown={(event) => {
            if (
              event.key === "Enter" &&
              !event.shiftKey &&
              !event.nativeEvent.isComposing
            ) {
              event.preventDefault();
              onSubmit();
            }
          }}
        />
        <Button
          aria-label="입력한 선수 등록"
          title="선수 등록"
          disabled={isPending || !raw.trim()}
          aria-busy={isPending}
          className="size-11 shrink-0 rounded-full px-0"
          onClick={onSubmit}
        >
          {isPending ? (
            <LoaderCircle
              size={20}
              aria-hidden="true"
              className="animate-spin"
            />
          ) : (
            <ArrowUp size={20} aria-hidden="true" />
          )}
        </Button>
      </div>
      <div className="text-muted mt-2 flex items-start justify-between gap-2 text-xs">
        <p id={helpId} className="py-3">
          첫 포지션이 주 포지션이에요.
        </p>
        <details className="relative shrink-0">
          <summary
            aria-label="입력 도움말"
            className="flex size-11 cursor-pointer list-none items-center justify-center"
          >
            <Info size={17} aria-hidden="true" />
          </summary>
          <p className="bg-foreground absolute right-0 z-10 w-60 rounded-lg p-3 text-white shadow-md">
            이름 · 등번호 · 주 포지션 · 부 포지션 순으로 입력하세요. 등번호와 부
            포지션은 생략할 수 있어요.
          </p>
        </details>
      </div>
    </>
  );
};
