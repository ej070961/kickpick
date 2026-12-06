import {
  getPositionLabel,
  PLAYER_POSITION_CODES,
  type PlayerPositionCode,
} from "@/entities/position";
import type { PlayerDraft } from "../model/playerDraft";

/** 명확히 해석한 항목만 채우고 모호한 내용은 사용자 확인 대상으로 남깁니다. */
export const parsePlayerInput = (
  input: string,
): {
  draft: PlayerDraft;
  unresolved: string[];
  hasMultipleNumbers: boolean;
} => {
  const draft: PlayerDraft = {
    name: "",
    playerNumber: "",
    mainPosition: "",
    subPositions: [],
  };
  const unresolved: string[] = [];
  const numbers: string[] = [];
  const names: string[] = [];
  let hasProfileToken = false;
  const aliases = new Map<string, PlayerPositionCode>(
    PLAYER_POSITION_CODES.map((code) => [
      getPositionLabel(code).description,
      code,
    ]),
  );
  aliases.set("중앙공격수", "CF");
  aliases.set("스트라이커", "CF");
  for (const token of input
    .trim()
    .split(/[\s,/]+/)
    .filter(Boolean)) {
    const upper = token.toUpperCase();
    const position =
      PLAYER_POSITION_CODES.find((code) => code === upper) ??
      aliases.get(token);
    if (position) {
      hasProfileToken = true;
      if (!draft.mainPosition) draft.mainPosition = position;
      else if (
        position !== draft.mainPosition &&
        !draft.subPositions.includes(position)
      )
        draft.subPositions.push(position);
    } else if (/^-?\d+(?:\.\d+)?번?$/.test(token)) {
      hasProfileToken = true;
      numbers.push(token.replace(/번$/, ""));
    } else if (!hasProfileToken && !/\d/.test(token)) names.push(token);
    else unresolved.push(token);
  }
  draft.name = names.join(" ");
  draft.playerNumber = numbers.length === 1 ? numbers[0] : "";
  return { draft, unresolved, hasMultipleNumbers: numbers.length > 1 };
};
