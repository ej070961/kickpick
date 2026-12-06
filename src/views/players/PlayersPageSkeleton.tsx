import { PlayerCardLayout } from "@/entities/player";
import { PlayerRegistrationSkeleton } from "@/features/player-manage/ui/PlayerRegistrationSkeleton";
import { BottomActionBar } from "@/shared/ui";
import { PlayersPageLayout } from "./PlayersPageLayout";

/** 실제 화면의 레이아웃·등록 패널·카드 외곽·CTA를 공유하는 페이지 로딩 상태입니다. */
export const PlayersPageSkeleton = () => (
  <section aria-label="선수 명단 불러오는 중" aria-busy="true">
    <PlayersPageLayout
      count={
        <span className="bg-surface inline-block h-5 w-9 animate-pulse rounded-md align-middle" />
      }
      sidebar={<PlayerRegistrationSkeleton />}
      mobileActions={
        <BottomActionBar className="lg:hidden" aria-hidden="true">
          <div className="bg-mint-surface animate-pulse" />
          <div className="bg-surface-strong animate-pulse" />
        </BottomActionBar>
      }
    >
      <div className="space-y-4" aria-hidden="true">
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <div className="bg-surface h-11 min-w-40 flex-1 animate-pulse rounded-lg" />
            <div className="bg-surface hidden h-11 w-24 animate-pulse rounded-lg lg:block" />
          </div>
          <div className="flex min-h-5 items-center">
            <div className="bg-surface h-4 w-60 max-w-full animate-pulse rounded-md" />
          </div>
        </div>
        <ol className="space-y-2">
          {Array.from({ length: 4 }, (_, index) => (
            <PlayerCardLayout key={index}>
              <div className="bg-surface hidden size-11 shrink-0 animate-pulse rounded-lg lg:block" />
              <div className="bg-mint-surface size-10 shrink-0 animate-pulse rounded-lg" />
              <div className="min-w-0 flex-1">
                <div className="bg-surface h-6 w-28 max-w-full animate-pulse rounded-md" />
                <div className="mt-1.5 flex gap-1.5">
                  <div className="bg-surface h-[22px] w-10 animate-pulse rounded-md" />
                  <div className="bg-surface h-[22px] w-10 animate-pulse rounded-md" />
                </div>
              </div>
              <div className="flex shrink-0 items-center gap-0.5">
                <div className="bg-surface h-[88px] w-9 animate-pulse rounded-lg lg:hidden" />
                <div className="bg-surface size-11 animate-pulse rounded-lg" />
              </div>
            </PlayerCardLayout>
          ))}
        </ol>
      </div>
    </PlayersPageLayout>
  </section>
);
