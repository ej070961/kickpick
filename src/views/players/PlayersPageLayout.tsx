import type { ReactNode } from "react";
import { PageHeader, PageLayout } from "@/shared/ui";

type Props = {
  count: ReactNode;
  children: ReactNode;
  sidebar: ReactNode;
  mobileActions: ReactNode;
};

/** 선수 화면과 로딩 화면이 헤더·명단 제목·열 배치·하단 영역을 공유합니다. */
export const PlayersPageLayout = ({
  count,
  children,
  sidebar,
  mobileActions,
}: Props) => (
  <PageLayout>
    <PageHeader
      title="선수 관리"
      description="팀 명단과 선수별 포지션을 관리하세요."
    />
    <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(320px,390px)]">
      <section aria-label="선수 명단" className="min-w-0">
        <div className="mb-4 flex min-h-11 items-center justify-between gap-3">
          <h2 className="text-lg font-bold">등록 선수 {count}</h2>
        </div>
        {children}
      </section>
      <div className="hidden min-w-0 lg:sticky lg:top-6 lg:block">
        {sidebar}
      </div>
    </div>
    {mobileActions}
  </PageLayout>
);
