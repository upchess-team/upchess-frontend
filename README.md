# UPCHESS 프론트엔드

Next.js App Router, TypeScript, Tailwind CSS를 사용합니다. 서버 데이터는 TanStack Query로 관리하고 NestJS API는 openapi-fetch로 호출합니다.

## 로컬 실행

Node.js 22.12 이상과 pnpm 10.33.0 환경에서 다음 명령을 실행합니다.

```sh
pnpm install
cp .env.example .env.local
pnpm dev
```

기본 프론트엔드 주소는 http://localhost:3000 입니다. 백엔드 포트를 변경하면 .env.local의 NEXT_PUBLIC_API_ORIGIN도 변경합니다. 명세에 /api 경로가 포함되어 있으므로 이 값에는 origin만 입력합니다.

## API 타입 갱신

백엔드 실행 중에 `pnpm api:generate`를 실행하면 /api/docs-json에서 src/shared/api/schema.d.ts를 생성합니다. 생성된 타입을 저장소에 포함하므로 일반 빌드에는 백엔드 연결이 필요하지 않습니다.

## 검증

```sh
pnpm typecheck
pnpm build
```

## 폴더 구조

- src/app에는 페이지, 레이아웃, 전역 스타일과 Provider를 둡니다.
- src/app/_components에는 홈 화면 컴포넌트와 화면 전용 훅을 둡니다.
- src/domains에는 클럽 업무 규칙과 세션·클럽 API를 둡니다. 각 도메인의 api/queries.ts에서 queryOptions로 조회 키와 조회 함수를 함께 정의합니다.
- src/shared/api에는 API 클라이언트와 생성된 타입을, src/shared/ui에는 공통 UI를 둡니다.
