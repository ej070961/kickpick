import type { ReactNode } from "react";
import { PlayerRegistrationSheet } from "./PlayerRegistrationSheet";

type Props = {
  children: ReactNode;
  actions?: ReactNode;
  presentation?: "panel" | "sheet";
  onClose?: () => void;
  isCloseDisabled?: boolean;
};

/** 제목·여백을 공유하며 모바일에서는 같은 본문을 바텀시트로 표시합니다. */
export const PlayerRegistrationLayout = ({
  children,
  actions,
  presentation = "panel",
  onClose,
  isCloseDisabled = false,
}: Props) => {
  if (presentation === "sheet" && onClose) {
    return (
      <PlayerRegistrationSheet
        onClose={onClose}
        isCloseDisabled={isCloseDisabled}
      >
        <RegistrationSection actions={actions}>{children}</RegistrationSection>
      </PlayerRegistrationSheet>
    );
  }
  return (
    <RegistrationSection actions={actions}>{children}</RegistrationSection>
  );
};

const RegistrationSection = ({
  children,
  actions,
}: Pick<Props, "children" | "actions">) => (
  <section
    aria-label="선수 추가"
    className="border-border bg-card min-w-0 rounded-2xl border p-5 shadow-sm"
  >
    <div className="mb-4 flex min-h-11 items-center justify-between">
      <h2 className="text-lg font-bold">선수 추가</h2>
      {actions}
    </div>
    {children}
  </section>
);
