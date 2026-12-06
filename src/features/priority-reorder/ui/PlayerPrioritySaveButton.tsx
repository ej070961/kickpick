"use client";

import { Button } from "@/shared/ui";

type Props = {
  isPending: boolean;
  onSave: () => void;
  className?: string;
};

/** 데스크톱 도구 모음과 모바일 CTA에서 같은 저장 상태를 표시합니다. */
export const PlayerPrioritySaveButton = ({
  isPending,
  onSave,
  className = "",
}: Props) => (
  <Button
    variant="dark"
    className={`min-w-24 disabled:bg-slate-100 disabled:text-slate-500 disabled:opacity-100 ${className}`}
    disabled={isPending}
    onClick={onSave}
    aria-busy={isPending}
  >
    {isPending ? "저장 중" : "순서 저장"}
  </Button>
);
