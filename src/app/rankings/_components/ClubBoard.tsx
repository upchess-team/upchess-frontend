"use client";

import Image from "next/image";
import clubLogo from "../../../../design-decisions/assets/brand/logo.png";
import { buttonStyle } from "@/shared/ui/styles";

import { useEffect, useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { ApiError } from "@/shared/api/client";
import { logout } from "@/domains/session/api/mutations";
import { sessionQuery, fetchProfile } from "@/domains/session/api/queries";
import { clubKey, rankingsQuery } from "@/domains/club/api/queries";
import { LoginDialog } from "./LoginDialog";
import { Settings } from "./Settings";
import { Promotions } from "./Promotions";

/** 공개 랭킹과 회원용 승급 현황을 화면 너비에 맞춰 배치한다. */
export function ClubBoard() {
  const cache = useQueryClient();
  const [page, setPage] = useState(1);
  const [dialog, setDialog] = useState<"login" | "settings" | null>(null);
  const [logoutError, setLogoutError] = useState("");
  const [leaving, setLeaving] = useState(false);
  const session = useQuery(sessionQuery);
  const user = session.data;
  const admin = user?.role === "admin";
  const ranking = useQuery({
    ...rankingsQuery(user?.id, page),
    enabled: !session.isPending,
  });
  const pages = Math.max(1, Math.ceil((ranking.data?.total ?? 0) / 10));
  useEffect(() => {
    if (!ranking.data) return;
    if (page > pages) {
      setPage(pages);
      return;
    }
    if (pages <= 1 || dialog) return;
    const timer = window.setTimeout(
      () => setPage((page % pages) + 1),
      page === 1 ? 20000 : 10000,
    );
    return () => window.clearTimeout(timer);
  }, [page, pages, ranking.data, dialog]);

  useEffect(() => {
    function clearSession() {
      cache.setQueryData(sessionQuery.queryKey, null);
      cache.removeQueries({ queryKey: clubKey });
      setDialog(null);
      setPage(1);
    }
    window.addEventListener("club-session-ended", clearSession);
    return () => window.removeEventListener("club-session-ended", clearSession);
  }, [cache]);

  async function signOut() {
    setLeaving(true);
    setLogoutError("");
    try {
      await logout();
      window.dispatchEvent(new Event("club-session-ended"));
    } catch (error) {
      setLogoutError(
        error instanceof Error ? error.message : "로그아웃에 실패했습니다.",
      );
    } finally {
      setLeaving(false);
    }
  }
  const privateBoard =
    !user &&
    ranking.error instanceof ApiError &&
    [401, 403].includes(ranking.error.status);
  return (
    <div className="mx-auto w-full max-w-7xl flex-1 px-3 py-5 sm:px-6 sm:py-10">
      <header className="mb-5 flex flex-wrap items-center justify-between gap-4 rounded-xl bg-brand-surface p-4 text-on-brand sm:p-6">
        <div className="flex items-center gap-4">
          <Image src={clubLogo} alt="" sizes="(min-width: 640px) 80px, 56px" className="size-14 rounded-md sm:size-20" />
          <h1 className="text-2xl font-bold tracking-tight sm:text-4xl">클럽 랭킹</h1>
        </div>
        <div className="flex min-w-0 flex-wrap items-center gap-2 text-sm [&_button]:rounded-md [&_button]:text-ink">
          {admin && (
            <button
              className={`${buttonStyle} size-9 text-[13px]`}
              aria-label="랭킹 설정"
              onClick={() => setDialog("settings")}
            >
              ⚙
            </button>
          )}
          {user ? (
            <>
              <span className="wrap-anywhere">{user.nickname || user.email}</span>
              <button
                className={buttonStyle}
                onClick={signOut}
                disabled={leaving}
              >
                로그아웃
              </button>
            </>
          ) : (
            <button
              className={buttonStyle}
              onClick={() => setDialog("login")}
              disabled={session.isPending}
            >
              로그인
            </button>
          )}
        </div>
      </header>
      {session.error && (
        <p className="my-3 wrap-anywhere text-error" role="alert">
          세션 확인 실패 · {session.error.message}{" "}
          <button className={buttonStyle} onClick={() => session.refetch()}>
            다시 확인
          </button>
        </p>
      )}
      {logoutError && (
        <p className="my-3 wrap-anywhere text-error" role="alert">
          {logoutError}
        </p>
      )}
      <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_17rem]">
        <section
          className="min-w-0 overflow-hidden rounded-xl border border-line bg-white"
          aria-label="클럽 랭킹"
        >
          <div className="flex items-baseline justify-between gap-2 px-4 py-4 sm:px-6">
            <h2 className="text-lg font-bold">선수 순위</h2>
            {ranking.data && <span className="text-sm text-muted">총 {ranking.data.total}명</span>}
          </div>
          <div className="overflow-x-auto">
            <table aria-label="선수 순위" className="w-full table-fixed border-collapse text-left tabular-nums">
              <thead className="border-y border-line bg-board text-xs text-ink [&_th]:py-2.5">
                <tr>
                  <th className="w-10 text-center sm:w-16">순위</th>
                  <th>선수</th>
                  <th className="hidden w-32 md:table-cell">티어</th>
                  {["승", "무", "패"].map((label) => (
                    <th className="w-7 text-center sm:w-14" key={label}>{label}</th>
                  ))}
                  <th className="w-14 text-center sm:w-24">변동</th>
                </tr>
              </thead>
              <tbody className="text-sm sm:text-base [&_td]:py-3 [&_tr:not(:last-child)]:border-b [&_tr:not(:last-child)]:border-line">
                {ranking.data?.items.map((p) => (
                  <tr key={p.playerId}>
                    <td className="text-center">
                      <span className={p.rank <= 3 ? "inline-flex min-w-7 justify-center rounded-md bg-brand-surface px-1 py-0.5 font-bold text-on-brand" : "font-medium"}>
                        {p.rank}
                      </span>
                    </td>
                    <td>
                      <div className="flex items-center gap-1.5 pr-1 sm:gap-3">
                        <img className="size-6 shrink-0 object-contain sm:size-9" src={`/tiers/${encodeURIComponent(p.tierCode)}.png`} alt="" />
                        <div className="min-w-0">
                          <span className="block wrap-anywhere font-bold">{p.name}</span>
                          <span className="block text-xs text-muted md:hidden">{p.tierCode.replaceAll("_", " ")}</span>
                        </div>
                      </div>
                    </td>
                    <td className="hidden text-sm font-medium md:table-cell">{p.tierCode.replaceAll("_", " ")}</td>
                    <td className="text-center font-semibold">{p.wins}</td>
                    <td className="text-center">{p.draws}</td>
                    <td className="text-center">{p.losses}</td>
                    <td className="text-center text-xs font-semibold sm:text-sm">
                      {p.rankChange === null ? (
                        "기록 없음"
                      ) : p.rankChange === 0 ? (
                        "유지"
                      ) : (
                        <span
                          className={
                            p.rankChange > 0 ? "text-win" : "text-loss"
                          }
                        >
                          {p.rankChange > 0 ? "▲" : "▼"}{" "}
                          {Math.abs(p.rankChange)}
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {ranking.isPending && <p className="p-4">랭킹을 불러오는 중…</p>}
          {privateBoard ? (
            <p className="p-4">로그인하면 클럽 랭킹을 볼 수 있어요.</p>
          ) : (
            ranking.error && (
              <p className="wrap-anywhere p-4 text-error" role="alert">
                {ranking.error.message}{" "}
                <button
                  className={buttonStyle}
                  onClick={() => ranking.refetch()}
                >
                  다시 시도
                </button>
              </p>
            )
          )}
          {ranking.data?.total === 0 && (
            <p className="p-4">등록된 선수가 없습니다.</p>
          )}
          {pages > 1 && (
            <nav
              className="flex flex-wrap items-center justify-center gap-4 border-t border-line p-3 text-sm tabular-nums"
              aria-label="랭킹 페이지"
            >
              <button
                className={buttonStyle}
                disabled={page === 1}
                onClick={() => setPage(page - 1)}
              >
                이전
              </button>
              {page} / {pages}
              <button
                className={buttonStyle}
                disabled={page === pages}
                onClick={() => setPage(page + 1)}
              >
                다음
              </button>
            </nav>
          )}
        </section>
        <aside className="self-start rounded-xl border border-line bg-white p-4 sm:p-5">
          <div className="mb-2 border-b border-line pb-3">
            <h2 className="text-lg font-bold">승급 대기자</h2>
          </div>
          {user ? (
            <Promotions accountId={user.id} admin={admin} />
          ) : (
            <p className="py-2.5 text-sm text-muted">
              {session.isPending ? "확인 중…" : "로그인 후 확인할 수 있어요."}
            </p>
          )}
        </aside>
      </div>
      {dialog === "login" && (
        <LoginDialog
          close={() => setDialog(null)}
          onLogin={async () => {
            cache.setQueryData(sessionQuery.queryKey, await fetchProfile());
            setPage(1);
          }}
        />
      )}
      {dialog === "settings" && admin && (
        <Settings accountId={user.id} close={() => setDialog(null)} />
      )}
    </div>
  );
}
