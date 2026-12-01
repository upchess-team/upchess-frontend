"use client";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { clubKey } from "@/domains/club/api/queries";
import { sessionQuery } from "@/domains/session/api/queries";
import { useEffect, useState, type ReactNode } from "react";

/** 화면 이동 중에도 같은 쿼리 캐시를 사용한다. */
export function Providers({ children }: { children: ReactNode }) {
  const [client] = useState(() => new QueryClient());
  useEffect(() => {
    // 어느 회원 화면에서 만료되더라도 이전 계정의 기록을 캐시에서 비운다.
    function clearSession() {
      client.setQueryData(sessionQuery.queryKey, null);
      client.removeQueries({ queryKey: clubKey });
    }
    window.addEventListener("club-session-ended", clearSession);
    return () => window.removeEventListener("club-session-ended", clearSession);
  }, [client]);
  return <QueryClientProvider client={client}>{children}</QueryClientProvider>;
}
