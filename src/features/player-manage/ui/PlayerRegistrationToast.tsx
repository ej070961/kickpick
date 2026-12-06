"use client";
import type { Player } from "@/entities/player";
import { Toast } from "@/shared/ui";
type Props = {
  player: Player;
  inSheet: boolean;
  onEdit: () => void;
  onDismiss: () => void;
};
/** 등록한 프로필 요약과 해당 선수의 수정 진입점을 표시합니다. */
export const PlayerRegistrationToast = ({
  player,
  inSheet,
  onEdit,
  onDismiss,
}: Props) => (
  <Toast
    key={player.id}
    message={`${player.name} 선수를 등록했어요.`}
    description={[
      player.playerNumber === null ? null : `${player.playerNumber}번`,
      [player.mainPosition, ...player.subPositions].join(" / "),
    ]
      .filter(Boolean)
      .join(" · ")}
    action={{ label: "수정", onClick: onEdit }}
    duration={6000}
    onDismiss={onDismiss}
    className={
      inSheet
        ? "bottom-[max(1rem,env(safe-area-inset-bottom))]"
        : "bottom-[calc(4.5rem+env(safe-area-inset-bottom))] lg:bottom-4"
    }
  />
);
