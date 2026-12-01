"use client";

import {
  Pagination,
  PaginationContent,
  PaginationItem,
} from "@/shared/ui/pagination";
import { Separator } from "@/shared/ui/separator";
import {
  Field,
  FieldLabel,
  FieldLegend,
  FieldSet,
  FieldGroup,
} from "@/shared/ui/field";
import { StatusMessage } from "@/shared/ui/StatusMessage";
import { Input } from "@/shared/ui/input";
import { Button } from "@/shared/ui/button";
import { useRef, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { SelectField } from "@/shared/ui/SelectField";

import { useClubAction } from "./useClubAction";
import { playersQuery, matchesQuery } from "@/domains/club/api/queries";
import { recordMatch, updateMatchResult } from "@/domains/club/api/mutations";
import { matchResult, results, today } from "@/domains/club/model/match";
import { ResultSelect } from "./ResultSelect";

/** 대국 입력과 결과 수정을 같은 경기 기록에 반영한다. */
export function MatchSettings({ accountId }: { accountId: string }) {
  const [page, setPage] = useState(1);
  const players = useQuery(playersQuery(accountId));
  const matches = useQuery(matchesQuery(accountId, page));
  const action = useClubAction();
  const [formVersion, setFormVersion] = useState(0);
  const request = useRef({ fields: "", id: "" });
  return (
    <FieldSet disabled={action.isPending}>
      <FieldLegend>전적</FieldLegend>
      <form
        key={formVersion}
        onSubmit={(e) => {
          e.preventDefault();
          const element = e.currentTarget;
          const form = new FormData(element);
          const game = {
            playedOn: String(form.get("date")),
            whitePlayerId: String(form.get("white")),
            blackPlayerId: String(form.get("black")),
            result: matchResult(form.get("result")),
          };
          action.mutate(async () => {
            if (game.whitePlayerId === game.blackPlayerId)
              throw new Error("백과 흑은 서로 다른 선수여야 합니다.");
            // 응답만 유실됐을 때 같은 경기가 두 번 기록되는 것을 방지한다.
            const fields = JSON.stringify(game);
            if (request.current.fields !== fields)
              request.current = { fields, id: crypto.randomUUID() };
            await recordMatch({ ...game, requestId: request.current.id });
            request.current = { fields: "", id: "" };
            setFormVersion((version) => version + 1);
            setPage(1);
          });
        }}
      >
        <FieldGroup>
          <Field>
            <FieldLabel htmlFor="MatchSettings-대국일">대국일</FieldLabel>
            <Input
              id="MatchSettings-대국일"
              type="date"
              name="date"
              required
              defaultValue={today()}
            />
          </Field>
          {(["white", "black"] as const).map((color) => (
            <SelectField
              key={color}
              name={color}
              label={color === "white" ? "백 선수" : "흑 선수"}
              placeholder="선수 선택"
              required
              options={(players.data ?? []).map((p) => ({
                value: p.id,
                label: p.name,
              }))}
            />
          ))}
          <ResultSelect />
          <Button type="submit">경기 기록 추가</Button>
        </FieldGroup>
      </form>
      {players.error && (
        <StatusMessage state="error">{players.error.message}</StatusMessage>
      )}
      {action.error && (
        <StatusMessage state="error">{action.error.message}</StatusMessage>
      )}
      {action.isSuccess && <p role="status">저장했습니다.</p>}
      <Separator />
      <h3>경기 기록</h3>
      {matches.isPending && (
        <StatusMessage state="loading">불러오는 중…</StatusMessage>
      )}
      {matches.error && (
        <StatusMessage state="error">{matches.error.message}</StatusMessage>
      )}
      {matches.data?.items.length === 0 && (
        <StatusMessage>기록된 경기가 없습니다.</StatusMessage>
      )}
      {matches.data?.items.map((m) =>
        m.matchType === "promotion" ? (
          <p key={m.id}>
            {m.playedOn} · 승급전 · 백 {m.whiteName} · 흑 {m.blackName} ·{" "}
            {results[m.result]}
          </p>
        ) : (
          <form
            key={m.id + m.result}
            onSubmit={(e) => {
              e.preventDefault();
              const result = matchResult(
                new FormData(e.currentTarget).get("result"),
              );
              action.mutate(() => updateMatchResult(m.id, result));
            }}
          >
            <FieldGroup>
              <span>{m.playedOn} · 일반전</span>
              <span>
                백 {m.whiteName} · 흑 {m.blackName}
              </span>
              <ResultSelect value={m.result} />
              <Button type="submit">결과 수정</Button>
            </FieldGroup>
          </form>
        ),
      )}
      {(page > 1 || matches.data?.hasMore) && (
        <Pagination aria-label="경기 기록 페이지">
          <PaginationContent>
            <PaginationItem>
              <Button disabled={page === 1} onClick={() => setPage(page - 1)}>
                이전
              </Button>
            </PaginationItem>
            <PaginationItem>{page}</PaginationItem>
            <PaginationItem>
              <Button
                disabled={!matches.data?.hasMore}
                onClick={() => setPage(page + 1)}
              >
                다음
              </Button>
            </PaginationItem>
          </PaginationContent>
        </Pagination>
      )}
    </FieldSet>
  );
}
