import { queryOptions } from "@tanstack/react-query";
import { api, body, renewSession } from "@/shared/api/client";

/** 로그인 직후에는 새 토큰으로 권한과 프로필을 확인한다. */
export function fetchProfile(signal?: AbortSignal) {
  return body(api.GET("/api/users/me", { signal }));
}

/** 새로 열린 탭에서는 쿠키로 세션을 복원한 뒤 프로필을 조회한다. */
export const sessionQuery = queryOptions({
  queryKey: ["session"] as const,
  queryFn: async ({ signal }) =>
    (await renewSession()) ? fetchProfile(signal) : null,
  staleTime: Infinity,
  retry: false,
});
