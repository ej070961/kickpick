# priority-reorder

선수 검색과 배치 우선순위 초안·저장을 담당한다. 별도의 정렬 모드나 취소 버튼 없이 목록에서 바로 조정한다.

## 역할

- `actions/priorityActions.ts`: current team 활성 명단 검증과 순서 저장.
- `model/usePlayerPriorities.ts`: 최신 선수 props와 정렬 ID 초안 대조, 이동과 저장 상태. 삭제된 선수는 제외하고 새 선수는 끝에 추가한다. 변경 여부로 저장 버튼을 제어하지 않으며 저장 중에만 비활성화한다.
- `ui/PlayerPriorityList.tsx`: 검색과 DnD 연결·카드 목록. 저장 상태는 전달받은 공통 hook 결과를 사용한다.
- `ui/SortablePlayerCard.tsx`: 데스크톱 핸들·키보드 정렬, 모바일 위/아래 버튼. 실제 외곽은 `entities/player`의 `PlayerCardLayout`을 사용한다.
- `ui/PlayerPrioritySaveButton.tsx`: 데스크톱 도구 모음과 모바일 CTA의 저장 버튼.

이전 `PriorityBoardSummary`는 더 이상 사용하지 않아 제거했다. 페이지 레이아웃과 모바일 액션 조합은 `views/players`에 있으며, 하단 고정과 등분 배치는 shared `BottomActionBar`가 담당한다.

카드 왼쪽 번호는 전체 명단 기준 배치 우선순위다. 등번호는 이름 옆에 별도로 표시한다. 검색 중에는 이동을 비활성화하고, 편집·삭제는 `PlayerActionsMenu`를 사용한다.

## 관련 문서

- `docs/component-conventions.md`
- `docs/project-design.md`
- `docs/decisions/0006-player-quick-entry.md`
