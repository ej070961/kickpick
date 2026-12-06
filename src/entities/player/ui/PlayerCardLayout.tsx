import type { ComponentPropsWithRef } from "react";
import { cn } from "@/shared/lib/cn";

type Props = ComponentPropsWithRef<"li">;

/** 실제 선수 카드와 로딩 카드의 외곽·최소 높이를 한곳에서 관리합니다. */
export const PlayerCardLayout = ({ className, ...props }: Props) => (
  <li
    className={cn(
      "border-border bg-card flex min-h-[114px] items-center gap-3 rounded-lg border px-3 py-3 shadow-sm sm:px-4 lg:min-h-[78px]",
      className,
    )}
    {...props}
  />
);
