"use client";

import { useCallback, useEffect, useState } from "react";
import { Users } from "lucide-react";
import type { Player } from "@/entities/player";
import { PlayerRegistrationPanel } from "@/features/player-manage/ui/PlayerRegistrationPanel";
import { usePlayerPriorities } from "@/features/priority-reorder/model/usePlayerPriorities";
import { PlayerPriorityList } from "@/features/priority-reorder/ui/PlayerPriorityList";
import { EmptyStatePanel } from "@/shared/ui";
import { PlayersPageLayout } from "./PlayersPageLayout";
import { PlayersMobileActionBar } from "./PlayersMobileActionBar";

type Props = { players: Player[] };

/** 선수 화면의 데이터·추가 창 상태와 도메인 기능을 조합합니다. */
export const PlayersPageContent = ({ players }: Props) => {
  const [isEntryOpen, setIsEntryOpen] = useState(false);
  const priorities = usePlayerPriorities(players);
  const [highlightedPlayerId, setHighlightedPlayerId] = useState<string | null>(
    null,
  );
  const handleRegistered = useCallback(
    (player: Player) => setHighlightedPlayerId(player.id),
    [],
  );
  useEffect(() => {
    if (!highlightedPlayerId) return;
    const timeout = setTimeout(() => setHighlightedPlayerId(null), 5000);
    return () => clearTimeout(timeout);
  }, [highlightedPlayerId]);
  return (
    <>
      <PlayersPageLayout
        count={`${players.length}명`}
        sidebar={
          <PlayerRegistrationPanel
            players={players}
            onRegistered={handleRegistered}
          />
        }
        mobileActions={
          <PlayersMobileActionBar
            priorities={priorities}
            onAdd={() => setIsEntryOpen(true)}
          />
        }
      >
        {players.length === 0 ? (
          <EmptyStatePanel
            icon={<Users size={22} />}
            title="아직 등록된 선수가 없어요"
            description={
              priorities.statusMessage ?? "등록한 선수가 여기에 표시돼요."
            }
          />
        ) : (
          <PlayerPriorityList
            priorities={priorities}
            highlightedPlayerId={highlightedPlayerId}
          />
        )}
      </PlayersPageLayout>
      {isEntryOpen && (
        <PlayerRegistrationPanel
          presentation="sheet"
          players={players}
          onClose={() => setIsEntryOpen(false)}
          onRegistered={handleRegistered}
        />
      )}
    </>
  );
};
