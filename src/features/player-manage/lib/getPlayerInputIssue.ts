import { hasDuplicatePlayer, playerSchema } from "../model/playerValidation";
import type { Player } from "@/entities/player";
import type { parsePlayerInput } from "./parsePlayerInput";

type ParsedPlayerInput = ReturnType<typeof parsePlayerInput>;

/** 필수 정보·모호한 내용·중복을 검사해 즉시 등록 대신 보완이 필요한 이유를 반환합니다. */
export const getPlayerInputIssue = (
  { draft, unresolved, hasMultipleNumbers }: ParsedPlayerInput,
  players: Player[],
): string | null => {
  if (!draft.name.trim()) return "이름을 입력해 주세요.";
  if (hasMultipleNumbers)
    return "등번호가 여러 개예요. 사용할 번호를 입력해 주세요.";
  if (unresolved.length > 0) return "확인하지 못한 내용을 수정해 주세요.";
  if (!draft.mainPosition) return "주 포지션을 선택해 주세요.";
  if (!playerSchema.safeParse(draft).success)
    return "등번호는 0~99 사이 정수로 입력해 주세요.";
  if (hasDuplicatePlayer(players, draft.name, draft.playerNumber))
    return "같은 이름과 등번호의 선수가 있어요.";
  return null;
};
