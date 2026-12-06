"use client";

import type { ComponentProps, ReactNode } from "react";
import { useFormStatus } from "react-dom";
import { LoaderCircle } from "lucide-react";
import { cn } from "@/shared/lib/cn";
import { Button } from "./Button";

type FormSubmitButtonProps = {
  children: ReactNode;
  className?: string;
  disabled?: boolean;
  pendingLabel?: string;
  variant?: ComponentProps<typeof Button>["variant"];
};

/**
 * 제출 중에는 버튼 너비를 유지하고 라벨 대신 스피너만 표시합니다.
 */
export function FormSubmitButton({
  children,
  className,
  disabled = false,
  pendingLabel = "처리 중",
  variant,
}: FormSubmitButtonProps) {
  const { pending } = useFormStatus();

  return (
    <Button
      type="submit"
      className={cn("relative", className)}
      aria-busy={pending}
      aria-label={pending ? pendingLabel : undefined}
      disabled={disabled || pending}
      variant={variant}
    >
      <span
        className={cn(
          "inline-flex items-center justify-center gap-2",
          pending && "invisible",
        )}
        aria-hidden={pending || undefined}
      >
        {children}
      </span>
      {pending && (
        <LoaderCircle
          size={18}
          aria-hidden="true"
          className="absolute animate-spin motion-reduce:animate-none"
        />
      )}
    </Button>
  );
}
