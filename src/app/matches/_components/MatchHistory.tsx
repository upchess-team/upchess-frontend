"use client";

import Link from "next/link";
import { useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { matchesQuery } from "@/domains/club/api/queries";
import { results } from "@/domains/club/model/match";
import { sessionQuery, fetchProfile } from "@/domains/session/api/queries";
import { buttonStyle } from "@/shared/ui/styles";
import { LoginDialog } from "../../_components/LoginDialog";

/** 세션을 확인한 회원에게만 요청한 페이지의 일반전과 승급전을 표시한다. */
export function MatchHistory({ page }: { page: number }) {
  const session = useQuery(sessionQuery);
  const cache = useQueryClient();
  const [loggingIn, setLoggingIn] = useState(false);
  const user = session.data;
  const matches = useQuery({
    ...matchesQuery(user?.id ?? "", page),
    enabled: !!user,
  });
  if (session.isPending)
    return (
      <p className="p-5" role="status">
        로그인 상태 확인 중…
      </p>
    );
  const error = session.error ?? (user ? matches.error : null);
  if (error) {
    return (
      <div className="flex flex-wrap items-center gap-3 p-5" role="alert">
        <span className="text-error">{error.message}</span>
        <button
          className={buttonStyle}
          onClick={() =>
            session.error ? session.refetch() : matches.refetch()
          }
        >
          다시 시도
        </button>
      </div>
    );
  }
  if (!user) {
    return (
      <div className="flex flex-wrap items-center gap-3 p-5">
        <p>로그인하면 경기 기록을 볼 수 있어요.</p>
        <button className={buttonStyle} onClick={() => setLoggingIn(true)}>
          로그인
        </button>
        {loggingIn && (
          <LoginDialog
            close={() => setLoggingIn(false)}
            onLogin={async () => {
              cache.setQueryData(sessionQuery.queryKey, await fetchProfile());
            }}
          />
        )}
      </div>
    );
  }
  if (!matches.data)
    return (
      <p className="p-5" role="status">
        경기 기록을 불러오는 중…
      </p>
    );
  const { items, hasMore } = matches.data;
  return (
    <>
      {items.length ? (
        <table
          className="w-full table-fixed text-center text-sm sm:text-base"
          aria-label="최근 경기순 대국 기록"
        >
          <thead className="border-b border-line bg-board text-xs sm:text-sm [&_th]:py-3">
            <tr>
              <th className="w-24 pl-3 text-left sm:w-1/4 sm:pl-6">
                대국일 · 유형
              </th>
              <th>백 선수</th>
              <th className="w-16 sm:w-1/6">결과</th>
              <th>흑 선수</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line [&_td]:px-1 [&_td]:py-3">
            {items.map((match) => (
              <tr key={match.id}>
                <th
                  scope="row"
                  className="py-3 pl-3 text-left font-normal sm:pl-6"
                >
                  <time
                    dateTime={match.playedOn}
                    className="block tabular-nums"
                  >
                    {match.playedOn}
                  </time>
                  <span className="text-xs text-muted">
                    {match.matchType === "promotion" ? "승급전" : "일반전"}
                  </span>
                </th>
                <td className="wrap-anywhere">{match.whiteName}</td>
                <td className="font-bold">{results[match.result]}</td>
                <td className="wrap-anywhere">{match.blackName}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p className="p-5">
          {page === 1
            ? "기록된 경기가 없습니다."
            : "이 페이지에 경기 기록이 없습니다."}
        </p>
      )}
      {(page > 1 || hasMore) && (
        <nav
          aria-label="경기 기록 페이지"
          className="flex items-center justify-center gap-4 border-t border-line p-3 text-sm"
        >
          {page > 1 && (
            <Link
              className={buttonStyle}
              href={page === 2 ? "/matches" : `/matches?page=${page - 1}`}
            >
              이전
            </Link>
          )}
          <span>{page}페이지</span>
          {hasMore && (
            <Link className={buttonStyle} href={`/matches?page=${page + 1}`}>
              다음
            </Link>
          )}
        </nav>
      )}
    </>
  );
}
