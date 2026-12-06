import type { PlayerPositionCode } from "@/entities/position";

export type PlayerDraft = {
  name: string;
  playerNumber: string;
  mainPosition: PlayerPositionCode | "";
  subPositions: PlayerPositionCode[];
};
