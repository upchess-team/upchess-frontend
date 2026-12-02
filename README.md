# UPCHESS 프론트엔드

Next.js App Router, TypeScript, Tailwind CSS를 사용합니다. 서버 데이터는 TanStack Query로 관리하고 NestJS API는 openapi-fetch로 호출합니다.

폴더 구조와 코드 배치 기준은 [프로젝트 아키텍처](AGENTS.md#프로젝트-아키텍처)를 참고하세요.

## 로컬 실행

Node.js 22.13 이상인 22.x 또는 24 이상과 pnpm 10.33.0 환경에서 다음 명령을 실행합니다.

```sh
pnpm install
cp .env.example .env.local
pnpm dev
```

기본 프론트엔드 주소는 http://localhost:3000 입니다. 브라우저는 현재 프론트엔드 주소의 `/api/*`를 호출하고, Next.js는 같은 경로로 NestJS에 요청을 전달합니다. `NEXT_PUBLIC_API_ORIGIN`에는 백엔드의 origin만 입력합니다. 로컬에서 백엔드 포트를 바꾸면 `.env.local`의 값을 변경하고, 운영에서 값을 바꾸면 프론트엔드를 다시 배포합니다.

## API 타입 갱신

백엔드 실행 중에 `pnpm api:generate`를 실행하면 /api/docs-json에서 src/shared/api/schema.d.ts를 생성합니다. 생성된 타입을 저장소에 포함하므로 일반 빌드에는 백엔드 연결이 필요하지 않습니다.

## 백엔드 변경과 함께 배포할 때

1. DB 변경이 있으면 백엔드 저장소에서 개발 DB에 마이그레이션을 적용하고 로컬 백엔드를 실행합니다.
2. API 계약이 바뀌면 프론트엔드에서 `pnpm api:generate`로 타입을 갱신합니다. `pnpm dev`로 변경한 화면을 열고 로컬 API와 연동되는지 확인합니다.
3. 새 API에 의존하는 화면은 백엔드의 운영 마이그레이션이 성공하고 해당 API가 운영 트래픽을 받는 것을 확인한 뒤 프론트엔드 `main`에 push합니다.

## 검증

```sh
pnpm run ci
pnpm build
```

`pnpm run ci`는 `typecheck`, `lint`, `format-check` 순서로 실행합니다. 각 명령은 `pnpm run <명령>`으로 따로 실행할 수 있습니다. ESLint 경고도 CI 실패로 처리합니다.

포맷 수정은 `pnpm run format`으로 실행합니다. Prettier 기본값을 사용하며 생성된 API 타입, Next.js 생성 파일, 빌드 산출물과 잠금 파일은 검사에서 제외합니다.

## 작업 단위 실행기

메인 에이전트가 각 단위의 작업과 완료 조건을 한 인자에 담아 현재 작업 트리에서 실행합니다.

```sh
pnpm units "잘못된 랭킹 페이지 번호를 처리하고 page=0이 첫 페이지를 표시하는지 확인" "페이지 이동 링크를 추가하고 2페이지 직접 진입 확인"
```

각 단위는 별도 Codex 세션이 구현하고, 읽기 전용 세션이 그 단위에서 바뀐 내용과 완료 조건을 리뷰합니다. 리뷰가 통과해야 다음 단위가 시작됩니다. 실패하면 이유와 작업 중인 변경을 남기고 종료합니다. 실행 중에는 같은 작업 트리를 다른 작업과 동시에 편집하지 마세요.
