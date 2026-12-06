import assert from "node:assert/strict";
import { test } from "node:test";
import type { Player } from "@/entities/player";
import {
  hasDuplicatePlayer,
  parseSubPositions,
  playerSchema,
} from "./playerValidation";

const draft = {
  name: " 홍길동 ",
  playerNumber: "",
  mainPosition: "GK",
  subPositions: [],
};

test("공통 검증은 빈 등번호와 0번을 구분하고 이름 공백을 제거한다", () => {
  assert.equal(playerSchema.parse(draft).playerNumber, null);
  assert.equal(playerSchema.parse(draft).name, "홍길동");
  assert.equal(
    playerSchema.parse({ ...draft, playerNumber: "0" }).playerNumber,
    0,
  );
  assert.equal(
    playerSchema.parse({ ...draft, playerNumber: "01" }).playerNumber,
    1,
  );
});

test("빠른 입력과 직접 저장 모두 정수 표기와 포지션 코드를 검증한다", () => {
  for (const playerNumber of ["-1", "100", "1.5", "1.0", "1e1", " "])
    assert.equal(
      playerSchema.safeParse({ ...draft, playerNumber }).success,
      false,
    );
  for (const override of [
    { name: " " },
    { mainPosition: "" },
    { mainPosition: "INVALID" },
    { subPositions: ["INVALID"] },
  ])
    assert.equal(
      playerSchema.safeParse({ ...draft, ...override }).success,
      false,
    );
});

test("보조 포지션은 주 포지션과 미지원 값을 저장하지 않는다", () => {
  const data = new FormData();
  for (const value of ["GK", "LB", "INVALID", "LWB"])
    data.append("subPositions", value);
  assert.deepEqual(parseSubPositions(data, "GK"), ["LB", "LWB"]);
});

test("중복 확인에서 수정 대상 자신과 번호가 다른 동명이인을 제외한다", () => {
  const player: Player = {
    id: "a",
    teamId: "team",
    name: "홍길동",
    playerNumber: null,
    mainPosition: "GK",
    subPositions: [],
    priorityRank: 1,
    isDeleted: false,
    createdAt: "2026-12-06",
  };
  assert.equal(hasDuplicatePlayer([player], " 홍길동 ", ""), true);
  assert.equal(hasDuplicatePlayer([player], "홍길동", "", "a"), false);
  assert.equal(hasDuplicatePlayer([player], "홍길동", "0"), false);
});
