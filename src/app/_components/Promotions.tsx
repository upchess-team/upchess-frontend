"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { buttonStyle, fieldStyle } from "@/shared/ui/styles";
import { useClubAction } from "./useClubAction";
import {
  candidatesQuery,
  pairingsQuery,
  playersQuery,
} from "@/domains/club/api/queries";
import {
  cancelPromotion,
  drawPromotion,
  recordPromotionResult,
} from "@/domains/club/api/mutations";
import { matchResult, today } from "@/domains/club/model/match";
import { Dialog } from "@/shared/ui/Dialog";
import { ResultSelect } from "./ResultSelect";

/** 서버가 선정한 후보와 저장한 대진으로 승급전 진행 상태를 복원한다. */
export function Promotions({
  admin,
  accountId,
}: {
  admin: boolean;
  accountId: string;
}) {
  const candidates = useQuery(candidatesQuery(accountId));
  const pairs = useQuery(pairingsQuery(accountId));
  const pending = pairs.data?.filter((p) => p.status === "pending") ?? [];
  const players = useQuery({
    ...playersQuery(accountId),
    enabled: pending.length > 0,
  });
  const [tier, setTier] = useState("");
  const [selected, setSelected] = useState("");
  const action = useClubAction();
  const groups = new Map<string, NonNullable<typeof candidates.data>>();
  for (const p of candidates.data ?? []) {
    const members = groups.get(p.tierCode) ?? [];
    members.push(p);
    groups.set(p.tierCode, members);
  }
  const pair = pending.find((p) => p.id === selected);
  function name(id: string) {
    return players.data?.find((p) => p.id === id)?.name ?? "선수 정보 확인 중";
  }
  function close() {
    if (!action.isPending) {
      setTier("");
      setSelected("");
      action.reset();
    }
  }
  return (
    <>
      {candidates.isPending && <p>불러오는 중…</p>}
      {[candidates, pairs, players].map(
        (q, i) =>
          q.error && (
            <p key={i} role="alert">
              {q.error.message}{" "}
              <button className={buttonStyle} onClick={() => q.refetch()}>
                다시 시도
              </button>
            </p>
          ),
      )}
      {candidates.data?.length === 0 && (
        <p className="py-2.5 text-sm text-muted">
          현재 승급 대기자가 없습니다.
        </p>
      )}
      {[...groups].map(([code, members]) => (
        <div
          className="border-t border-line pt-2 pb-1.5 first:border-0 first:pt-0"
          key={code}
        >
          <div className="mb-0.5 flex items-center justify-between gap-1.5">
            <span className="text-[10px] font-black tracking-[0.2px] text-muted">
              {code.replaceAll("_", " ")}
            </span>
            {admin && members.length >= 3 && (
              <button
                className="cursor-pointer border border-line bg-white px-[7px] py-[3px] text-[10px] font-black hover:bg-board"
                onClick={() => setTier(code)}
              >
                추첨
              </button>
            )}
          </div>
          {members.map((p) => (
            <div
              className="flex items-center gap-2 border-t border-line px-0.5 py-[7px] first-of-type:border-0"
              key={p.id}
            >
              {p.name}
            </div>
          ))}
        </div>
      ))}
      {pending.length > 0 && (
        <h3 className="my-3 text-lg font-bold">진행 중인 승급전</h3>
      )}
      {pending.map((p) => (
        <div
          className="flex items-center gap-2 border-t border-line px-0.5 py-[7px] first-of-type:border-0"
          key={p.id}
        >
          {name(p.playerAId)} · {name(p.playerBId)}
          {admin && (
            <button className={buttonStyle} onClick={() => setSelected(p.id)}>
              대진 관리
            </button>
          )}
        </div>
      ))}
      {tier && (
        <Dialog title="승급전 추첨" close={close}>
          <p>{tier.replaceAll("_", " ")} 대기자 중 두 선수를 추첨합니다.</p>
          <button
            className={buttonStyle}
            disabled={action.isPending}
            onClick={() =>
              action.mutate(async () => {
                const draw = await drawPromotion(tier);
                setTier("");
                setSelected(draw.id);
              })
            }
          >
            추첨 시작
          </button>
          {action.error && (
            <p className="my-3 wrap-anywhere text-[#9b322e]" role="alert">
              {action.error.message}
            </p>
          )}
        </Dialog>
      )}
      {pair && admin && (
        <Dialog title="승급전 대진" close={close}>
          <p>
            {name(pair.playerAId)} 대 {name(pair.playerBId)}
          </p>
          <form
            className="mb-3.5 grid gap-2.5 [&>button]:font-bold"
            onSubmit={(e) => {
              e.preventDefault();
              const f = new FormData(e.currentTarget);
              action.mutate(
                () =>
                  recordPromotionResult(pair.id, {
                    playedOn: String(f.get("date")),
                    whitePlayerId: String(f.get("white")),
                    result: matchResult(f.get("result")),
                  }),
                { onSuccess: () => setSelected("") },
              );
            }}
          >
            <label className="grid gap-1 text-sm">
              대국일
              <input
                className={fieldStyle}
                required
                name="date"
                type="date"
                defaultValue={today()}
              />
            </label>
            <label className="grid gap-1 text-sm">
              백 선수
              <select className={fieldStyle} name="white">
                {[pair.playerAId, pair.playerBId].map((id) => (
                  <option key={id} value={id}>
                    {name(id)}
                  </option>
                ))}
              </select>
            </label>
            <ResultSelect />
            <button className={buttonStyle} disabled={action.isPending}>
              결과 저장
            </button>
          </form>
          <button
            className={buttonStyle}
            disabled={action.isPending}
            onClick={() => {
              if (window.confirm("이 대진을 취소할까요?"))
                action.mutate(() => cancelPromotion(pair.id), {
                  onSuccess: () => setSelected(""),
                });
            }}
          >
            대진 취소
          </button>
          {action.error && (
            <p className="my-3 wrap-anywhere text-[#9b322e]" role="alert">
              {action.error.message}
            </p>
          )}
        </Dialog>
      )}
    </>
  );
}
