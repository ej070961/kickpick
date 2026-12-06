# player-manage

선수 등록·수정·삭제와 입력 초안을 담당한다. 명단 정렬은 `priority-reorder`, 화면 조립과 페이지 로딩은 `views/players`에서 처리한다.

## 역할

- `actions/playerActions.ts`: current team 기준 생성·수정·soft delete Server Actions.
- `lib/parsePlayerInput.ts`: 빠른 입력을 해석하는 순수 함수. 인식하지 못한 내용과 복수 번호를 확인 대상으로 반환한다.
- `lib/parsePlayerInput.test.ts`: 해석 규칙과 경계 케이스 검증.
- `model/playerDraft.ts`: 저장 전 등록 초안 타입.
- `model/playerEntryMode.ts`: 빠른 입력·직접 입력의 모드와 표시 문구.
- `model/usePlayerFormState.ts`: 폼 값, 초기화, 주/부 포지션 연동.
- `ui/PlayerRegistrationPanel.tsx`: 입력 방식 전환 정책·확인·연속 등록. 공통 세그먼트는 표현만 담당한다.
- `ui/PlayerRegistrationLayout.tsx`: 등록 패널과 스켈레톤의 제목·여백을 공유하고 패널·바텀시트 표시 분기를 담당한다.
- `ui/PlayerRegistrationSkeleton.tsx`: 공통 프레임·비활성 세그먼트와 입력 placeholder로 구성한다.
- `ui/PlayerRegistrationSheet.tsx`: 모바일 native dialog 바텀시트·포커스·스크롤 잠금·닫기 요청.
- `ui/PlayerQuickInput.tsx`: 입력창 내부 확인 버튼, IME Enter, 자동 높이와 도움말.
- `ui/PlayerForm.tsx`: 생성·수정 공통 폼과 중복 확인.
- `ui/PlayerPositionFields.tsx`: 주/부 포지션 입력. 기본 이름·등번호 필드는 `PlayerForm`에 둔다.
- `ui/PlayerFormDialog.tsx`: 더보기 메뉴에서 여는 편집 창.
- `ui/PlayerActionsMenu.tsx`: 편집·삭제 메뉴. 각 창은 메뉴 밖의 형제로 렌더링한다.
- `ui/PlayerDeleteDialog.tsx`: 삭제 확인·pending·실패 안내.
- `ui/PlayerRegistrationToast.tsx`: 등록 결과 요약과 해당 선수 수정 액션.
- `model/usePlayerSave.ts`: 등록·수정 저장의 pending, 예외 처리, 동기 중복 제출 잠금.
- `model/playerValidation.ts`: 클라이언트·서버 공통 검증과 중복 판정.
- `model/playerValidation.test.ts`: 빈 번호·0번 구분, 번호/포지션 오류, 수정 대상 중복 제외 검증.
- `shared/ui/FormSubmitButton.tsx`: 여러 feature에서 사용하는 도메인 없는 제출 버튼.

## 화면과 공유하는 경계

보완 폼은 입력 방식·원문 key와 initialValues로 초안을 반영하고, 저장 성공 시 명시적으로 필드를 비운다. 모바일과 데스크톱은 같은 등록 패널을 사용한다. 페이지 전체 스켈레톤은 `views/players/PlayersPageSkeleton.tsx`로 이동했다. 미사용 `EditPlayerModal`, `DeletePlayerButton`은 제거했다. 공통 UI는 `shared/ui`, 선수 카드 프레임은 `entities/player`에서 제공한다. DB 변경은 없다.

## 관련 문서

- `docs/project-design.md`
- `docs/component-conventions.md`
- `docs/database-schema.md`
- `docs/decisions/0006-player-quick-entry.md`

## 즉시 등록

빠른 입력은 `getPlayerInputIssue`로 정상 여부를 판단해 확인 폼 없이 저장한다. 보완이 필요한 경우만 폼으로 보낸다. `usePlayerRegistration`은 원문·보완 초안·입력 방식과 등록을 관리한다. 저장 실행은 `usePlayerSave`에 위임하고 성공한 Player를 콜백으로 직접 전달한다. 토스트·편집 창·포커스는 `PlayerRegistrationPanel`이 소유한다. 바텀시트는 children과 명시적인 닫기·pending 계약만 받는다. 성공 응답의 실제 선수 ID로 수정 창을 열고, `onRegistered` 콜백으로 목록 강조를 요청한다. 실패 시 원문은 유지한다. `getPlayerInputIssue.test.ts`가 자동 등록하면 안 되는 입력을 검증한다.

## 등록 상태 구조

`usePlayerRegistration`의 `input`은 입력 방식(`mode`), 원문(`inputText`), 보완 정보(`correction`), 안내(`message`)를 함께 관리한다. 보완 정보는 해석 결과와 해당 원문(`source`)을 함께 보관한다. 입력 방식 변경·보완 요청·등록 성공은 각각 한 번의 상태 갱신으로 처리한다. 성공 시 입력 방식을 유지하고 나머지를 초기화하며 실패 시 입력을 유지한다.

`lastRegisteredRef`는 서버 명단 갱신 전 중복 판정에만 사용한다. 렌더링에 사용하지 않으므로 state 대신 ref에 보관하고 제출 이벤트에서만 읽는다. 요청 중 여부와 동기 중복 제출 잠금은 `usePlayerSave`가 소유한다. 외부에는 `changeInput`, `changeMode`, `submitQuickInput`, `submitForm`만 제공하며 UI가 내부 setter를 직접 조합하지 않는다.
