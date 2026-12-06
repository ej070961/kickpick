import { SegmentedControl } from "@/shared/ui";
import { PLAYER_ENTRY_MODES } from "../model/playerEntryMode";
import { PlayerRegistrationLayout } from "./PlayerRegistrationLayout";

/** 실제 등록 패널의 제목과 세그먼트를 재사용하고 입력 내용만 로딩 표시로 대체합니다. */
export const PlayerRegistrationSkeleton = () => (
  <PlayerRegistrationLayout>
    <SegmentedControl
      label="선수 입력 방식"
      className="mb-4"
      value="quick"
      options={PLAYER_ENTRY_MODES}
      disabled
    />
    <div className="bg-surface flex h-[62px] items-center justify-between gap-2 rounded-[28px] border border-transparent p-2 pl-4">
      <div className="bg-surface-strong h-6 w-44 max-w-[65%] animate-pulse rounded-md" />
      <div className="bg-mint-surface size-11 shrink-0 animate-pulse rounded-full" />
    </div>
    <div className="mt-2 flex h-11 items-center justify-between gap-2">
      <div className="bg-surface h-4 w-44 max-w-[75%] animate-pulse rounded-md" />
      <div className="bg-surface size-4 animate-pulse rounded-full" />
    </div>
  </PlayerRegistrationLayout>
);
