import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/shared/lib/cn";

type Props = ComponentPropsWithoutRef<"div"> & { label?: string };

/** 하단에 패딩·간격 없이 액션을 같은 너비로 배치하고 본문에 같은 높이를 예약합니다. */
export const BottomActionBar = ({
  children,
  className,
  label = "하단 작업",
  ...props
}: Props) => (
  <div
    className={cn(
      "h-(--bottom-action-height) shrink-0 [--bottom-action-height:calc(3.5rem+env(safe-area-inset-bottom))]",
      className,
    )}
    {...props}
  >
    <div
      role="group"
      aria-label={label}
      className="bg-card fixed inset-x-0 bottom-0 z-30 flex [&>*]:min-h-(--bottom-action-height) [&>*]:min-w-0 [&>*]:flex-1 [&>*]:rounded-none [&>*]:pb-[env(safe-area-inset-bottom)]"
    >
      {children}
    </div>
  </div>
);
