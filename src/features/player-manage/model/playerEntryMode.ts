export type PlayerEntryMode = "quick" | "manual";

export const PLAYER_ENTRY_MODES = [
  { value: "quick", label: "빠른 입력" },
  { value: "manual", label: "직접 입력" },
] as const;
