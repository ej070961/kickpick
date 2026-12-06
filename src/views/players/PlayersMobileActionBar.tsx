"use client";

import { Plus } from "lucide-react";
import { BottomActionBar, Button } from "@/shared/ui";
import type { PlayerPriorities } from "@/features/priority-reorder/model/usePlayerPriorities";
import { PlayerPrioritySaveButton } from "@/features/priority-reorder/ui/PlayerPrioritySaveButton";

type Props = { priorities: PlayerPriorities; onAdd: () => void };

/** 선수 추가·순서 저장의 정책은 화면에 남기고 하단 배치는 공통 UI에 위임합니다. */
export const PlayersMobileActionBar = ({ priorities, onAdd }: Props) => (
  <BottomActionBar label="선수 관리 작업" className="lg:hidden">
    <Button
      variant="primary"
      disabled={priorities.isPending}
      leftIcon={<Plus size={18} aria-hidden="true" />}
      onClick={onAdd}
    >
      선수 추가
    </Button>
    <PlayerPrioritySaveButton
      isPending={priorities.isPending}
      onSave={priorities.handleSave}
    />
  </BottomActionBar>
);
