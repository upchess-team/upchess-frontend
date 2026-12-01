"use client";

import {
  Pagination,
  PaginationContent,
  PaginationItem,
} from "@/shared/ui/pagination";
import { StatusMessage } from "@/shared/ui/StatusMessage";
import { Card, CardContent, CardHeader, CardTitle } from "@/shared/ui/card";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/shared/ui/table";
import { Button } from "@/shared/ui/button";
import { Item, ItemContent, ItemTitle, ItemActions } from "@/shared/ui/item";
import { SettingsIcon } from "lucide-react";

import { useEffect, useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { ApiError } from "@/shared/api/client";
import { logout } from "@/domains/session/api/mutations";
import { sessionQuery, fetchProfile } from "@/domains/session/api/queries";
import { rankingsQuery } from "@/domains/club/api/queries";
import { LoginDialog } from "../../_components/LoginDialog";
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
      setDialog(null);
      setPage(1);
    }
    window.addEventListener("club-session-ended", clearSession);
    return () => window.removeEventListener("club-session-ended", clearSession);
  }, []);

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
    <div className="grid gap-6">
      <Item render={<header />}>
        <ItemContent>
          <ItemTitle>
            <h1>클럽 랭킹</h1>
          </ItemTitle>
        </ItemContent>
        <ItemActions className="min-w-0 flex-wrap">
          {admin && (
            <Button
              size="icon"
              aria-label="랭킹 설정"
              variant="secondary"
              onClick={() => setDialog("settings")}
            >
              <SettingsIcon />
            </Button>
          )}
          {user ? (
            <>
              <span className="whitespace-normal wrap-anywhere">
                {user.nickname || user.email}
              </span>
              <Button variant="secondary" onClick={signOut} disabled={leaving}>
                로그아웃
              </Button>
            </>
          ) : (
            <Button
              variant="secondary"
              onClick={() => setDialog("login")}
              disabled={session.isPending}
            >
              로그인
            </Button>
          )}
        </ItemActions>
      </Item>
      {session.error && (
        <StatusMessage state="error">
          세션 확인 실패 · {session.error.message}{" "}
          <Button onClick={() => session.refetch()}>다시 확인</Button>
        </StatusMessage>
      )}
      {logoutError && (
        <StatusMessage state="error">{logoutError}</StatusMessage>
      )}
      <div className="grid items-start gap-6 lg:grid-cols-3">
        <Card
          role="region"
          className="min-w-0 lg:col-span-2"
          aria-label="클럽 랭킹"
        >
          <CardContent>
            <Table aria-label="선수 순위">
              <TableCaption>
                선수 순위{ranking.data && ` · 총 ${ranking.data.total}명`}
              </TableCaption>
              <TableHeader>
                <TableRow>
                  <TableHead>순위</TableHead>
                  <TableHead>선수</TableHead>
                  <TableHead>티어</TableHead>
                  <TableHead>승</TableHead>
                  <TableHead>무</TableHead>
                  <TableHead>패</TableHead>
                  <TableHead className="text-right">변동</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {ranking.data?.items.map((p) => (
                  <TableRow key={p.playerId}>
                    <TableCell className="font-medium">{p.rank}</TableCell>
                    <TableCell>{p.name}</TableCell>
                    <TableCell>{p.tierCode.replaceAll("_", " ")}</TableCell>
                    <TableCell>{p.wins}</TableCell>
                    <TableCell>{p.draws}</TableCell>
                    <TableCell>{p.losses}</TableCell>
                    <TableCell className="text-right">
                      {p.rankChange === null ? (
                        "기록 없음"
                      ) : p.rankChange === 0 ? (
                        "유지"
                      ) : (
                        <span>
                          {p.rankChange > 0 ? "▲" : "▼"}{" "}
                          {Math.abs(p.rankChange)}
                        </span>
                      )}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
          {ranking.isPending && (
            <StatusMessage state="loading">랭킹을 불러오는 중…</StatusMessage>
          )}
          {privateBoard ? (
            <StatusMessage>로그인하면 클럽 랭킹을 볼 수 있어요.</StatusMessage>
          ) : (
            ranking.error && (
              <StatusMessage state="error">
                {ranking.error.message}{" "}
                <Button onClick={() => ranking.refetch()}>다시 시도</Button>
              </StatusMessage>
            )
          )}
          {ranking.data?.total === 0 && (
            <StatusMessage>등록된 선수가 없습니다.</StatusMessage>
          )}
          {pages > 1 && (
            <Pagination aria-label="랭킹 페이지">
              <PaginationContent>
                <PaginationItem>
                  <Button
                    disabled={page === 1}
                    onClick={() => setPage(page - 1)}
                  >
                    이전
                  </Button>
                </PaginationItem>
                <PaginationItem>
                  {page} / {pages}
                </PaginationItem>
                <PaginationItem>
                  <Button
                    disabled={page === pages}
                    onClick={() => setPage(page + 1)}
                  >
                    다음
                  </Button>
                </PaginationItem>
              </PaginationContent>
            </Pagination>
          )}
        </Card>
        <Card role="complementary" aria-label="승급 대기자">
          <CardHeader>
            <CardTitle>
              <h2>승급 대기자</h2>
            </CardTitle>
          </CardHeader>
          <CardContent>
            {user ? (
              <Promotions accountId={user.id} admin={admin} />
            ) : (
              <StatusMessage state={session.isPending ? "loading" : "empty"}>
                {session.isPending ? "확인 중…" : "로그인 후 확인할 수 있어요."}
              </StatusMessage>
            )}
          </CardContent>
        </Card>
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
