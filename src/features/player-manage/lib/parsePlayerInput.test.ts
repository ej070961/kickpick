import assert from "node:assert/strict";
import { test } from "node:test";
import { parsePlayerInput } from "./parsePlayerInput";

test("한 줄 입력을 이름·번호·주/부 포지션으로 분리한다", () => {
  assert.deepEqual(parsePlayerInput("홍길동 1 GK LB LWB"), {
    draft: {
      name: "홍길동",
      playerNumber: "1",
      mainPosition: "GK",
      subPositions: ["LB", "LWB"],
    },
    unresolved: [],
    hasMultipleNumbers: false,
  });
});
test("선택 항목을 생략하고 대소문자·구분자·중복 포지션을 정규화한다", () => {
  assert.deepEqual(parsePlayerInput("홍길동 gk, lb / GK lb").draft, {
    name: "홍길동",
    playerNumber: "",
    mainPosition: "GK",
    subPositions: ["LB"],
  });
});
test("누락된 필수 항목과 미인식 내용을 임의로 채우지 않는다", () => {
  assert.equal(parsePlayerInput("홍길동 1").draft.mainPosition, "");
  assert.equal(parsePlayerInput("1 GK").draft.name, "");
  assert.deepEqual(parsePlayerInput("홍길동 1 GK 왼쪽수비").unresolved, [
    "왼쪽수비",
  ]);
});
test("복수 번호는 확정하지 않으며 잘못된 번호는 폼 검증에 전달한다", () => {
  const multiple = parsePlayerInput("홍길동 1 2 GK");
  assert.equal(multiple.hasMultipleNumbers, true);
  assert.equal(multiple.draft.playerNumber, "");
  for (const number of ["100", "-1", "1.5"])
    assert.equal(
      parsePlayerInput(`홍길동 ${number} GK`).draft.playerNumber,
      number,
    );
});
test("공백 이름·0번·명확한 한글 포지션명을 유지한다", () => {
  assert.equal(
    parsePlayerInput("  Kim Min 0번 골키퍼 LB ").draft.name,
    "Kim Min",
  );
  assert.equal(parsePlayerInput("홍길동 0번 골키퍼").draft.playerNumber, "0");
  assert.equal(parsePlayerInput("홍길동 골키퍼").draft.mainPosition, "GK");
});
