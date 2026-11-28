import { api, body } from "@/shared/api/client";
import type { paths } from "@/shared/api/schema";

/** 등록 후 관리할 선수를 선택할 수 있도록 응답을 반환한다. */
export function createPlayer(name: string) {
  return body(api.POST("/api/players", { body: { name } }));
}

/** 선수 이름 변경을 기존 전적과 같은 선수 ID에 연결한다. */
export function renamePlayer(id: string, name: string) {
  return api.PATCH("/api/players/{id}", {
    params: { path: { id } },
    body: { name },
  });
}

/** 목표 티어와 변경 사유를 함께 기록한다. */
export function changeTier(
  id: string,
  change: paths["/api/tiers/players/{id}/history"]["post"]["requestBody"]["content"]["application/json"],
) {
  return api.POST("/api/tiers/players/{id}/history", {
    params: { path: { id } },
    body: change,
  });
}

/** 기존 전적이 있는 선수를 랭킹에서 숨긴다. */
export function hidePlayer(id: string) {
  return api.DELETE("/api/players/{id}", { params: { path: { id } } });
}

/** 같은 대국의 재시도에는 기존 요청 ID를 전달한다. */
export function recordMatch(
  game: paths["/api/matches"]["post"]["requestBody"]["content"]["application/json"],
) {
  return api.POST("/api/matches", { body: game });
}

/** 기존 대국에 수정된 결과를 반영한다. */
export function updateMatchResult(
  id: string,
  result: paths["/api/matches/{id}/result"]["patch"]["requestBody"]["content"]["application/json"]["result"],
) {
  return api.PATCH("/api/matches/{id}/result", {
    params: { path: { id } },
    body: { result },
  });
}

/** 순위 변동의 비교 기준이 되는 스냅샷을 확정한다. */
export function confirmRankings() {
  return body(api.POST("/api/rank-snapshots"));
}

/** 서버에서 추첨한 대진을 바로 관리할 수 있게 반환한다. */
export function drawPromotion(tierCode: string) {
  return body(api.POST("/api/promotion-matches", { body: { tierCode } }));
}

/** 승급전 결과는 일반전과 구분해 기록한다. */
export function recordPromotionResult(
  id: string,
  game: paths["/api/promotion-matches/{id}/result"]["post"]["requestBody"]["content"]["application/json"],
) {
  return api.POST("/api/promotion-matches/{id}/result", {
    params: { path: { id } },
    body: game,
  });
}

/** 지정한 승급 대진을 취소한다. */
export function cancelPromotion(id: string) {
  return api.POST("/api/promotion-matches/{id}/cancel", {
    params: { path: { id } },
  });
}
