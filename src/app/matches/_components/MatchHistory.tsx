"use client";

import {
  Pagination,
  PaginationContent,
  PaginationItem,
} from "@/shared/ui/pagination";
import { Empty, EmptyDescription } from "@/shared/ui/empty";
import { StatusMessage } from "@/shared/ui/StatusMessage";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/shared/ui/table";
import { Button, buttonVariants } from "@/shared/ui/button";
import { CardContent } from "@/shared/ui/card";
import Link from "next/link";
import { useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { matchesQuery } from "@/domains/club/api/queries";
import { results } from "@/domains/club/model/match";
import { sessionQuery, fetchProfile } from "@/domains/session/api/queries";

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
    return <StatusMessage state="loading">로그인 상태 확인 중…</StatusMessage>;
  const error = session.error ?? (user ? matches.error : null);
  if (error) {
    return (
      <StatusMessage state="error">
        {error.message}
        <Button
          onClick={() =>
            session.error ? session.refetch() : matches.refetch()
          }
        >
          다시 시도
        </Button>
      </StatusMessage>
    );
  }
  if (!user) {
    return (
      <Empty>
        <EmptyDescription>
          로그인하면 경기 기록을 볼 수 있어요.
        </EmptyDescription>
        <Button onClick={() => setLoggingIn(true)}>로그인</Button>
        {loggingIn && (
          <LoginDialog
            close={() => setLoggingIn(false)}
            onLogin={async () => {
              cache.setQueryData(sessionQuery.queryKey, await fetchProfile());
            }}
          />
        )}
      </Empty>
    );
  }
  if (!matches.data)
    return (
      <StatusMessage state="loading">경기 기록을 불러오는 중…</StatusMessage>
    );
  const { items, hasMore } = matches.data;
  return (
    <>
      {items.length ? (
        <CardContent>
          <Table aria-label="최근 경기순 대국 기록">
            <TableHeader>
              <TableRow>
                <TableHead>대국일</TableHead>
                <TableHead>유형</TableHead>
                <TableHead>백 선수</TableHead>
                <TableHead>흑 선수</TableHead>
                <TableHead className="text-right">결과</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {items.map((match) => (
                <TableRow key={match.id}>
                  <TableCell className="font-medium">
                    <time dateTime={match.playedOn}>{match.playedOn}</time>
                  </TableCell>
                  <TableCell>
                    {match.matchType === "promotion" ? "승급전" : "일반전"}
                  </TableCell>
                  <TableCell>{match.whiteName}</TableCell>
                  <TableCell>{match.blackName}</TableCell>
                  <TableCell className="text-right">
                    {results[match.result]}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      ) : (
        <StatusMessage>
          {page === 1
            ? "기록된 경기가 없습니다."
            : "이 페이지에 경기 기록이 없습니다."}
        </StatusMessage>
      )}
      {(page > 1 || hasMore) && (
        <Pagination aria-label="경기 기록 페이지">
          <PaginationContent>
            {page > 1 && (
              <PaginationItem>
                <Link
                  className={buttonVariants({ variant: "outline" })}
                  href={page === 2 ? "/matches" : `/matches?page=${page - 1}`}
                >
                  이전
                </Link>
              </PaginationItem>
            )}
            <PaginationItem>
              <span>{page}페이지</span>
            </PaginationItem>
            {hasMore && (
              <PaginationItem>
                <Link
                  className={buttonVariants({ variant: "outline" })}
                  href={`/matches?page=${page + 1}`}
                >
                  다음
                </Link>
              </PaginationItem>
            )}
          </PaginationContent>
        </Pagination>
      )}
    </>
  );
}
