"use client";

import { useRef, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { buttonStyle, fieldStyle } from "@/shared/ui/styles";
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
  const request = useRef({ fields: "", id: "" });
  return (
    <fieldset
      className="mb-3.5 grid min-w-0 content-start gap-2.5 border border-line p-3.5"
      disabled={action.isPending}
    >
      <legend className="font-bold">전적</legend>
      <form
        className="mb-3.5 grid gap-2.5 [&>button]:font-bold"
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
            element.reset();
            setPage(1);
          });
        }}
      >
        <label className="grid gap-1 text-sm">
          대국일
          <input
            className={fieldStyle}
            type="date"
            name="date"
            required
            defaultValue={today()}
          />
        </label>
        {(["white", "black"] as const).map((color) => (
          <label className="grid gap-1 text-sm" key={color}>
            {color === "white" ? "백 선수" : "흑 선수"}
            <select
              className={fieldStyle}
              name={color}
              required
              defaultValue=""
            >
              <option disabled value="">
                선수 선택
              </option>
              {players.data?.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name}
                </option>
              ))}
            </select>
          </label>
        ))}
        <ResultSelect />
        <button className={buttonStyle}>경기 기록 추가</button>
      </form>
      {players.error && (
        <p className="my-3 wrap-anywhere text-[#9b322e]" role="alert">
          {players.error.message}
        </p>
      )}
      {action.error && (
        <p className="my-3 wrap-anywhere text-[#9b322e]" role="alert">
          {action.error.message}
        </p>
      )}
      {action.isSuccess && <p role="status">저장했습니다.</p>}
      <h3 className="my-3 text-lg font-bold">경기 기록</h3>
      {matches.isPending && <p>불러오는 중…</p>}
      {matches.error && (
        <p className="my-3 wrap-anywhere text-[#9b322e]" role="alert">
          {matches.error.message}
        </p>
      )}
      {matches.data?.items.length === 0 && <p>기록된 경기가 없습니다.</p>}
      {matches.data?.items.map((m) =>
        m.matchType === "promotion" ? (
          <p className="border-t border-line pt-2.5" key={m.id}>
            {m.playedOn} · 승급전 · 백 {m.whiteName} · 흑 {m.blackName} ·{" "}
            {results[m.result]}
          </p>
        ) : (
          <form
            className="mb-3.5 grid gap-2.5 [&>button]:font-bold border-t border-line pt-2.5"
            key={m.id + m.result}
            onSubmit={(e) => {
              e.preventDefault();
              const result = matchResult(
                new FormData(e.currentTarget).get("result"),
              );
              action.mutate(() => updateMatchResult(m.id, result));
            }}
          >
            <strong>{m.playedOn} · 일반전</strong>
            <span>
              백 {m.whiteName} · 흑 {m.blackName}
            </span>
            <ResultSelect value={m.result} />
            <button className={buttonStyle}>결과 수정</button>
          </form>
        ),
      )}
      {(page > 1 || matches.data?.hasMore) && (
        <nav
          className="flex flex-wrap items-center gap-2"
          aria-label="경기 기록 페이지"
        >
          <button
            className={buttonStyle}
            disabled={page === 1}
            onClick={() => setPage(page - 1)}
          >
            이전
          </button>
          {page}
          <button
            className={buttonStyle}
            disabled={!matches.data?.hasMore}
            onClick={() => setPage(page + 1)}
          >
            다음
          </button>
        </nav>
      )}
    </fieldset>
  );
}
