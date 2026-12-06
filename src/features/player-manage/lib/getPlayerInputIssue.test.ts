import assert from "node:assert/strict";
import { test } from "node:test";
import type { Player } from "@/entities/player";
import { getPlayerInputIssue } from "./getPlayerInputIssue";
import { parsePlayerInput } from "./parsePlayerInput";

const existingPlayer: Player = {
  id: "player-1",
  teamId: "team-1",
  name: "홍길동",
  playerNumber: 1,
  mainPosition: "GK",
  subPositions: [],
  priorityRank: 1,
  isDeleted: false,
  createdAt: "2026-12-06T00:00:00Z",
};

test("명확한 입력은 선택 항목 없이도 바로 등록할 수 있다", () => {
  for (const raw of ["홍길동 1 GK LB LWB", "홍길동 GK", "홍길동 0번 gk"])
    assert.equal(getPlayerInputIssue(parsePlayerInput(raw), []), null);
});
test("필수 정보 누락은 자동 등록하지 않는다", () => {
  for (const raw of ["홍길동 1", "1 GK", ""])
    assert.ok(getPlayerInputIssue(parsePlayerInput(raw), []));
});
test("미인식 내용과 복수 등번호는 확인 폼으로 보낸다", () => {
  for (const raw of [
    "홍길동 1 GK 왼쪽수비",
    "홍길동 1 2 GK",
    "홍길동 1 GK\n김민수 2 CM",
  ])
    assert.ok(getPlayerInputIssue(parsePlayerInput(raw), []));
});
test("잘못된 등번호는 자동 저장하지 않는다", () => {
  for (const raw of ["홍길동 -1 GK", "홍길동 100 GK", "홍길동 1.5 GK"])
    assert.ok(getPlayerInputIssue(parsePlayerInput(raw), []));
});
test("동일 이름·번호는 확인하고 동명이인·선택 번호 생략은 구분한다", () => {
  assert.ok(
    getPlayerInputIssue(parsePlayerInput("홍길동 01 GK"), [existingPlayer]),
  );
  assert.equal(
    getPlayerInputIssue(parsePlayerInput("홍길동 2 GK"), [existingPlayer]),
    null,
  );
  assert.ok(
    getPlayerInputIssue(parsePlayerInput("홍길동 GK"), [
      { ...existingPlayer, playerNumber: null },
    ]),
  );
  assert.equal(
    getPlayerInputIssue(parsePlayerInput("홍길동 0 GK"), [
      { ...existingPlayer, playerNumber: null },
    ]),
    null,
  );
});
