"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { buttonStyle, fieldStyle } from "@/shared/ui/styles";
import { useClubAction } from "./useClubAction";
import { playersQuery, tiersQuery } from "@/domains/club/api/queries";
import {
  changeTier,
  createPlayer,
  hidePlayer,
  renamePlayer,
} from "@/domains/club/api/mutations";

/** 선수 선택과 편집 상태를 같은 설정 화면에서 유지한다. */
export function PlayerSettings({ accountId }: { accountId: string }) {
  const players = useQuery(playersQuery(accountId));
  const tiers = useQuery(tiersQuery(accountId));
  const [id, setId] = useState("");
  const player = players.data?.find((p) => p.id === id);
  const weight = tiers.data?.find((t) => t.code === player?.tierCode)?.weight;
  const action = useClubAction();
  return (
    <fieldset
      className="mb-3.5 grid min-w-0 content-start gap-2.5 border border-line p-3.5"
      disabled={action.isPending}
    >
      <legend className="font-bold">선수 / 랭크</legend>
      <form
        className="mb-3.5 grid gap-2.5 [&>button]:font-bold"
        onSubmit={(e) => {
          e.preventDefault();
          const form = e.currentTarget;
          const name = String(new FormData(form).get("name")).trim();
          action.mutate(async () => {
            const p = await createPlayer(name);
            setId(p.id);
            form.reset();
          });
        }}
      >
        <label className="grid gap-1 text-sm">
          새 선수 이름
          <input className={fieldStyle} name="name" required />
        </label>
        <button className={buttonStyle}>선수 추가</button>
      </form>
      {players.error && (
        <p className="my-3 wrap-anywhere text-[#9b322e]" role="alert">
          {players.error.message}
        </p>
      )}
      <label className="grid gap-1 text-sm">
        관리할 선수
        <select
          className={fieldStyle}
          value={id}
          onChange={(e) => {
            setId(e.target.value);
            action.reset();
          }}
        >
          <option value="">선수 선택</option>
          {players.data?.map((p) => (
            <option key={p.id} value={p.id}>
              {p.name} · {p.tierCode.replaceAll("_", " ")}
            </option>
          ))}
        </select>
      </label>
      {player && (
        <div key={player.id}>
          <form
            className="mb-3.5 grid gap-2.5 [&>button]:font-bold"
            onSubmit={(e) => {
              e.preventDefault();
              const name = String(
                new FormData(e.currentTarget).get("name"),
              ).trim();
              action.mutate(() => renamePlayer(id, name));
            }}
          >
            <label className="grid gap-1 text-sm">
              선수 이름
              <input
                className={fieldStyle}
                name="name"
                required
                defaultValue={player.name}
              />
            </label>
            <button className={buttonStyle}>이름 저장</button>
          </form>
          {tiers.error && (
            <p className="my-3 wrap-anywhere text-[#9b322e]" role="alert">
              {tiers.error.message}
            </p>
          )}
          <form
            className="mb-3.5 grid gap-2.5 [&>button]:font-bold"
            key={player.tierCode}
            onSubmit={(e) => {
              e.preventDefault();
              const form = new FormData(e.currentTarget);
              action.mutate(() =>
                changeTier(id, {
                  toTier: String(form.get("tier")),
                  reason: String(form.get("reason")),
                }),
              );
            }}
          >
            <label className="grid gap-1 text-sm">
              목표 티어
              <select
                className={fieldStyle}
                required
                name="tier"
                defaultValue=""
              >
                <option disabled value="">
                  티어 선택
                </option>
                {tiers.data
                  ?.filter(
                    (t) =>
                      weight !== undefined && Math.abs(t.weight - weight) === 1,
                  )
                  .map((t) => (
                    <option key={t.code} value={t.code}>
                      {t.code.replaceAll("_", " ")}
                    </option>
                  ))}
              </select>
            </label>
            <label className="grid gap-1 text-sm">
              변경 사유
              <input className={fieldStyle} required name="reason" />
            </label>
            <button className={buttonStyle}>티어 변경</button>
          </form>
          <button
            className={buttonStyle}
            onClick={() => {
              if (window.confirm(`${player.name} 선수를 랭킹에서 숨길까요?`))
                action.mutate(() => hidePlayer(id), {
                  onSuccess: () => setId(""),
                });
            }}
          >
            선수 숨기기
          </button>
        </div>
      )}
      {action.error && (
        <p className="my-3 wrap-anywhere text-[#9b322e]" role="alert">
          {action.error.message}
        </p>
      )}
      {action.isSuccess && <p role="status">반영했습니다.</p>}
    </fieldset>
  );
}
