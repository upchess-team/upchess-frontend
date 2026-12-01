## 프로젝트 아키텍처

```text
├── src/
│   ├── app/                      # 라우팅과 레이아웃
│   │   ├── _components/          # 여러 라우트가 공유하는 화면 구성
│   │   └── <라우트>/
│   │       └── _components/      # 해당 라우트의 컴포넌트와 훅
│   ├── domains/<도메인>/
│   │   ├── api/                  # 업무별 조회와 변경 요청
│   │   ├── model/                # 업무 규칙과 타입
│   │   └── ui/                   # 여러 화면에서 재사용하는 업무 UI
│   └── shared/                   # 업무에 의존하지 않는 공용 코드
│       ├── api/                  # API 클라이언트와 계약 타입
│       ├── lib/                  # 공용 함수와 훅
│       └── ui/                   # 공용 UI
├── public/                       # 정적 자산
├── scripts/                      # 개발 자동화
└── design-decisions/             # 디자인 결정 기록
```

<!-- DESIGN-DECISIONS:START -->

디자인이나 UI를 만들거나 수정하기 전에 [디자인 결정 목록](design-decisions/README.md)과 작업에 해당하는 문서를 먼저 읽는다.

- 브랜드 색상은 [색상 기록](design-decisions/color.md)을 따르고, 로고는 [로고 기록](design-decisions/logo.md)에 연결된 원본을 사용한다.
- 확정한 값은 프로젝트의 디자인 토큰을 통해 적용한다. 필요한 토큰이 없으면 확정값을 토큰에 추가한다.
- 기능별 UX, 아이콘, 모션 기록이 있으면 해당 문서의 흐름, 상태, 문구와 사양을 따른다. 미정인 항목은 확정된 규칙으로 취급하지 않는다.
- 기록된 디자인 결정 자체를 변경할 때 시안을 비교하고 선택한 결과를 해당 문서에 기록한다.
- UI 작업을 마치기 전에 변경한 색상, 크기, 글꼴이 확정된 기록 및 토큰과 일치하는지 확인한다.

<!-- DESIGN-DECISIONS:END -->

## 작업 분할과 하위 에이전트 운영

- 요구사항에 독립적으로 구현하고 검증할 결과물이 둘 이상이면 메인 에이전트가 결과물별로 작업을 나누고 각 단위의 완료 조건과 검증 방법을 정한다.
- 메인 에이전트는 각 단위의 목표, 담당 범위, 완료 조건, 필요한 맥락을 [작업 단위 실행기](README.md#작업-단위-실행기)에 순서대로 전달한다. 실행기는 단위마다 새 구현 에이전트를 시작한다.
- 구현이 끝나면 실행기는 별도 리뷰어에게 같은 완료 조건과 해당 단위의 변경 범위를 전달한다. 리뷰어는 요구사항 누락, 동작 오류, 기존 기능의 회귀, 적용되는 프로젝트 규칙 위반을 확인한다. 작업 시작 전에 있던 사용자 변경과 이번 단위의 변경을 구분한다.
- 메인 에이전트는 리뷰 지적을 검토하고, 필요한 수정과 검증을 마친 뒤 다음 단위를 시작한다. 지적을 반영하지 않기로 했다면 그 근거를 기록한다.
- 진행 상황과 다음 단위에 인계할 내용은 메인 에이전트가 관리한다. 모든 단위가 끝나면 단위 사이의 연동을 검증하고 전체 결과를 원래 요구사항과 대조한다.

### 작업 종료 후 정리

1. 이번 작업을 위해 생성한 임시 워크트리와 로컬 브랜치를 식별한다. 필요한 변경이 대상 브랜치에 반영됐는지 확인하고, 미반영 작업이나 사용자 변경이 있으면 보존한다.
2. 기본 작업 트리에서 `git worktree list`로 대상 경로를 확인한다. 임시 워크트리가 남아 있으면 `git -C <경로> status --short`로 미커밋·미추적 파일을 확인한 뒤, 깨끗한 워크트리만 `git worktree remove <경로>`로 제거한다.
3. 워크트리가 이미 제거된 경우에도 임시 로컬 브랜치는 `git branch -d <브랜치>`로 삭제한다. 미병합으로 거부되면 커밋과 diff를 대조하고, 필요한 변경이 별도 커밋으로 반영됐거나 사용자가 미반영 작업의 폐기를 명시한 경우에만 `git branch -D <브랜치>`를 사용한다.
4. `git worktree list`와 `git branch --list <브랜치>`로 정리 결과를 확인한다.

## 코드 배치 기준

디렉터리는 배치할 코드가 생길 때 만든다.

### 책임과 사용처에 따른 위치

코드의 책임과 실제 사용처를 기준으로 위치를 고른다. 테스트는 사용처 수에서 제외한다.

- URL, 경로·검색 조건 검증, 진입 조건과 화면 조립은 해당 `app/` 라우트가 소유한다.
- 업무 API 요청은 해당 도메인의 `api/`에 둔다. Query 키·조회 함수·조회 정책은 `api/queries.ts`에서 TanStack Query의 `queryOptions`로 정의한다. 매개변수가 있으면 옵션 팩토리를 사용한다. 화면은 같은 옵션을 재사용하면서 `enabled` 등 화면 조건만 추가한다. 변경 요청은 `api/mutations.ts`에 둔다. 생성된 OpenAPI 타입은 `shared/api/schema.d.ts`에서 가져온다.
- 함수·타입·상수에 업무 지식이 있으면 도메인의 `model/`에 둔다. 화면 전용 props, 입력 상태 타입과 변환 함수는 소유 컴포넌트 곁에 둔다. 업무와 무관한 공용 함수는 `shared/lib/`의 목적별 폴더에 둔다.
- 한 라우트에서만 쓰는 화면 구성은 해당 라우트의 `_components/`에 둔다. 여러 라우트가 조회·이동·사용자 동작을 조율하거나 여러 도메인을 조합하는 코드를 공유하면 가장 가까운 공통 상위 `_components/`에 둔다.
- 여러 화면에서 한 도메인의 데이터를 props로 받아 같은 업무 내용을 표시하는 컴포넌트는 해당 도메인의 `ui/`에 둔다. 업무와 무관한 공용 컴포넌트와 훅은 각각 `shared/ui/`, `shared/lib/hooks/`에 둔다.

사용처가 바뀌면 위치를 다시 판단한다. 미래의 재사용을 예상해 복사하거나 공용화하지 않는다. 도메인은 독립된 자원과 업무 책임을 기준으로 나눈다.

### 의존 방향과 API 계약

- 의존 방향은 `app → domains → shared`다. 화면은 공통 UI를 직접 사용할 수 있다. 하위 계층에서 상위 계층을 가져오지 않는다. 타입 import와 재내보내기에도 같은 규칙을 적용한다.
- 도메인 간 참조는 순환을 만들지 않는다. 도메인 코드에서 앱 라우터나 앱의 QueryClient 인스턴스를 가져오지 않는다. 가까운 파일은 상대 경로, 계층을 가로지르는 참조는 `@/` 별칭을 사용한다.
- 백엔드가 API 계약과 권한을 소유한다. 계약 변경 시 `pnpm api:generate`로 타입을 갱신하고 소비하는 요청과 화면을 함께 확인한다. 생성 파일을 직접 편집하거나 백엔드 구현을 import하지 않는다.

### 서버 상태, 화면 상태와 인증

- 서버 조회 결과는 TanStack Query가 관리한다. 랭킹의 페이지 번호와 공개·계정별 조회 범위처럼 응답을 바꾸는 조건을 Query 키에 포함한다. 공통 정책은 Provider에서, 업무별 재조회·재시도 조건은 도메인 Query 설정에서 관리한다.
- 변경 성공 후 영향을 받는 조회를 갱신한다. 예를 들어 경기 결과를 수정하면 경기 목록과 랭킹을 함께 확인한다. 캐시 접근은 `useQueryClient` 또는 전달받은 QueryClient를 사용한다.
- 공유 링크나 새로고침으로 복원할 조건은 URL에 둔다. 대화상자 열림, 작성 중인 경기 결과, 보드의 자동 순환 페이지는 화면 상태로 둔다. 조회 응답은 직접 수정하지 않고, 재조회가 진행 중인 입력을 덮어쓰지 않게 한다.
- 세션 확인 후 회원 전용 조회와 화면을 활성화한다. 로그아웃·만료·계정 변경 시 이전 계정의 캐시와 진행 중 요청 결과가 다음 계정에 노출되지 않게 한다. 관리자 메뉴의 표시 여부와 별개로 백엔드가 매 요청의 접근 권한을 판정한다.

### 파일과 UI

- UI 컴포넌트를 선택할 때는 shadcn/ui를 먼저 고려한다.
- 화면 조각을 재사용하거나 독립된 책임이 생기면 컴포넌트로 분리한다. 직접 작성한 컴포넌트를 별도 파일에 둘 때는 PascalCase로 파일명과 컴포넌트명을 맞춘다.
- Next.js 예약 파일은 프레임워크의 이름 규칙을 따른다. CLI 생성 파일은 도구의 파일명, export 구성, 주석 형식을 따른다.
- 별도 훅 파일 이름은 `use`로 시작한다. 화면 전용 훅은 소유 컴포넌트 곁에 둔다. 테스트는 대상 소스 옆에 두고, 단순 재내보내기용 `index.ts`와 역할 없는 래퍼는 만들지 않는다.
- 공통 UI는 개별 경로에서 가져오고 외형 선택은 해당 컴포넌트의 props로 제공한다. 폼과 대화상자는 네이티브 요소의 키보드·포커스 동작을 살린다.
- 색상과 글꼴의 원본값(raw 토큰)은 `src/shared/styles/token.css`의 `:root`에 정의한다. 용도별 이름(시맨틱 토큰)은 `src/app/globals.css`의 `@theme inline`에 정의하고 `var()`로 raw 토큰을 참조한다.
- 화면은 디자인 결정에 맞는 시맨틱 토큰을 `bg-background`, `text-destructive`처럼 Tailwind 클래스로 사용하고 다른 컴포넌트의 내부 스타일을 덮어쓰지 않는다. 모션을 추가할 때는 사용자의 동작 줄이기 설정을 따른다.

## 주석

직접 작성한 코드에서 호출자가 알아야 할 제약은 JSDoc으로, 구현만 보고 알기 어려운 이유는 해당 로직 곁에 `//`로 적는다. 주석은 한국어로 쓰고 코드 식별자는 원래 표기를 유지한다.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
