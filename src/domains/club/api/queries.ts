import { queryOptions } from "@tanstack/react-query";
import { api, body } from "@/shared/api/client";

/** 클럽 변경 후 관련 조회를 함께 갱신하는 데 사용한다. */
export const clubKey = ["club"] as const;

/** 설정과 승급 대진이 같은 선수 목록을 공유한다. */
export function playersQuery(accountId: string) {
  return queryOptions({
    queryKey: [...clubKey, "players", accountId] as const,
    queryFn: ({ signal }) => body(api.GET("/api/players", { signal })),
  });
}

/** 목표 티어 선택에 서버의 티어 순서를 사용한다. */
export function tiersQuery(accountId: string) {
  return queryOptions({
    queryKey: [...clubKey, "tiers", accountId] as const,
    queryFn: ({ signal }) => body(api.GET("/api/tiers", { signal })),
  });
}

/** 클럽의 승급 대기자를 조회한다. */
export function candidatesQuery(accountId: string) {
  return queryOptions({
    queryKey: [...clubKey, "candidates", accountId] as const,
    queryFn: ({ signal }) =>
      body(api.GET("/api/promotion-matches/candidates", { signal })),
  });
}

/** 저장된 대진에서 진행 중인 승급전을 복원한다. */
export function pairingsQuery(accountId: string) {
  return queryOptions({
    queryKey: [...clubKey, "pairings", accountId] as const,
    queryFn: ({ signal }) =>
      body(api.GET("/api/promotion-matches", { signal })),
  });
}

/** 경기 기록은 페이지별로 캐시한다. */
export function matchesQuery(accountId: string, page: number) {
  return queryOptions({
    queryKey: [...clubKey, "matches", accountId, page] as const,
    queryFn: ({ signal }) =>
      body(
        api.GET("/api/matches", {
          signal,
          params: { query: { page: String(page) } },
        }),
      ),
  });
}

/** 공개 랭킹과 계정별 랭킹을 페이지 단위로 분리한다. */
export function rankingsQuery(accountId: string | undefined, page: number) {
  return queryOptions({
    queryKey: [...clubKey, "rankings", accountId, page] as const,
    queryFn: ({ signal }) =>
      body(api.GET("/api/rankings", { signal, params: { query: { page } } })),
    retry: false,
  });
}
