"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { clubKey } from "@/domains/club/api/queries";

/** 변경 결과가 랭킹과 관리 화면 모두에 반영되도록 관련 조회를 갱신한다. */
export function useClubAction() {
  const cache = useQueryClient();
  return useMutation({
    mutationFn: (operation: () => Promise<unknown>) => operation(),
    onSuccess: () =>
      cache.invalidateQueries({
        queryKey: clubKey,
      }),
  });
}
