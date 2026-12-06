import { z } from "zod";
import type { Player } from "@/entities/player";
import {
  PLAYER_POSITION_CODES,
  type PlayerPositionCode,
} from "@/entities/position";

/** 빠른 입력과 서버 저장에 같은 필수값·등번호·포지션 규칙을 적용합니다. */
export const playerSchema = z.object({
  name: z.string().trim().min(1, "선수 이름을 입력해주세요."),
  playerNumber: z.union([
    z.literal("").transform(() => null),
    z
      .string()
      .regex(/^\d+$/, "등번호는 0~99 사이 정수로 입력해 주세요.")
      .transform(Number)
      .pipe(z.number().int().min(0).max(99)),
  ]),
  mainPosition: z.enum(PLAYER_POSITION_CODES, {
    error: "주 포지션을 선택해주세요.",
  }),
  subPositions: z.array(z.enum(PLAYER_POSITION_CODES)).default([]),
});

export const updatePlayerSchema = playerSchema.extend({
  id: z.string().uuid("선수 ID가 올바르지 않습니다."),
});

function isPlayerPositionCode(value: string): value is PlayerPositionCode {
  return PLAYER_POSITION_CODES.includes(value as PlayerPositionCode);
}

/** 제출한 보조 포지션에서 알 수 없는 값과 주 포지션 중복을 제외합니다. */
export const parseSubPositions = (formData: FormData, mainPosition: string) => {
  return formData
    .getAll("subPositions")
    .map(String)
    .filter((position): position is PlayerPositionCode =>
      isPlayerPositionCode(position),
    )
    .filter((position) => position !== mainPosition);
};

/** 같은 이름과 등번호의 기존 선수를 확인합니다. */
export const hasDuplicatePlayer = (
  players: Player[],
  name: string,
  playerNumber: string,
  excludeId?: string,
) =>
  players.some(
    (player) =>
      player.id !== excludeId &&
      player.name === name.trim() &&
      player.playerNumber ===
        (playerNumber === "" ? null : Number(playerNumber)),
  );
