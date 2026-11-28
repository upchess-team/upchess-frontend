"use client";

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

const medalColors = ["text-[#c89b19]", "text-[#92979c]", "text-[#a96c3d]"];

/** 공개 랭킹과 회원용 승급 현황을 원본 보드의 두 영역에 배치한다. */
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
    <main className="mx-auto flex min-h-screen max-w-[1540px] flex-col justify-center px-[18px] py-12 max-[901px]:px-3 max-[901px]:py-6 min-[1500px]:py-6">
      <header className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
        <div>
          <h1 className="text-4xl font-bold tracking-[-1px] max-[901px]:text-[clamp(21px,5vw,36px)]">
            UPCHESS CLUB RANKING
          </h1>
        </div>
        <div className="flex flex-wrap items-center gap-2">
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
              <span>{user.nickname || user.email}</span>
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
        <p className="my-3 wrap-anywhere text-[#9b322e]" role="alert">
          세션 확인 실패 · {session.error.message}{" "}
          <button className={buttonStyle} onClick={() => session.refetch()}>
            다시 확인
          </button>
        </p>
      )}
      {logoutError && (
        <p className="my-3 wrap-anywhere text-[#9b322e]" role="alert">
          {logoutError}
        </p>
      )}
      <div className="grid grid-cols-[minmax(0,1fr)_240px] gap-3.5 max-[901px]:grid-cols-1">
        <section
          className="overflow-hidden border border-line bg-white"
          aria-label="클럽 랭킹"
        >
          <div className="overflow-x-auto">
            <table className="w-full min-w-[610px] border-collapse text-left">
              <thead className="text-base text-muted [&_th]:border-b [&_th]:border-line [&_th]:px-4 [&_th]:py-3">
                <tr>
                  <th className="w-16">#</th>
                  <th>선수</th>
                  <th className="w-32">티어</th>
                  {["승", "무", "패"].map((v) => (
                    <th className="w-[62px] text-center" key={v}>
                      {v}
                    </th>
                  ))}
                  <th className="w-[120px]">순위 변동</th>
                </tr>
              </thead>
              <tbody className="text-[22px] [&_td]:px-3.5 [&_td]:py-4 [&_tr:not(:last-child)]:border-b [&_tr:not(:last-child)]:border-[#eeeeea]">
                {ranking.data?.items.map((p) => (
                  <tr key={p.playerId}>
                    <td
                      className={
                        p.rank <= 3
                          ? `text-center text-[25px] font-extrabold ${medalColors[p.rank - 1]}`
                          : "text-center"
                      }
                    >
                      #{p.rank}
                    </td>
                    <td>
                      <div className="flex min-w-0 items-center gap-[3px]">
                        <span className="whitespace-nowrap text-xl font-bold text-[#4a4946]">
                          {p.name}
                        </span>
                        <img
                          className="ml-px size-10 shrink-0 object-contain [&[alt=MASTER]]:h-[42px] [&[alt=MASTER]]:w-[50px]"
                          src={`/tiers/${encodeURIComponent(p.tierCode)}.png`}
                          alt={p.tierCode === "MASTER" ? "MASTER" : ""}
                        />
                      </div>
                    </td>
                    <td className="whitespace-nowrap text-base font-extrabold text-muted">
                      {p.tierCode.replaceAll("_", " ")}
                    </td>
                    <td className="text-center font-extrabold text-win">
                      {p.wins}
                    </td>
                    <td className="text-center font-extrabold text-[#666]">
                      {p.draws}
                    </td>
                    <td className="text-center font-extrabold text-loss">
                      {p.losses}
                    </td>
                    <td className="font-bold">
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
              <p className="wrap-anywhere p-4 text-[#9b322e]" role="alert">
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
              className="flex flex-wrap items-center gap-2 p-4"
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
        <aside className="self-start border border-line bg-white p-3">
          <div className="mb-2.5 flex items-center justify-between">
            <h2 className="text-[15px] font-bold">승급 대기자</h2>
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
    </main>
  );
}
