# UPCHESS 프론트엔드

Next.js App Router, TypeScript, Tailwind CSS를 사용합니다. 서버 데이터는 TanStack Query로 관리하고 NestJS API는 openapi-fetch로 호출합니다.

폴더 구조와 코드 배치 기준은 [프로젝트 아키텍처](AGENTS.md#프로젝트-아키텍처)를 참고하세요.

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
