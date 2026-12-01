"use client";

import {
  Item,
  ItemActions,
  ItemContent,
  ItemGroup,
  ItemTitle,
} from "@/shared/ui/item";
import { Field, FieldLabel, FieldGroup } from "@/shared/ui/field";
import { StatusMessage } from "@/shared/ui/StatusMessage";
import { Input } from "@/shared/ui/input";
import { Button } from "@/shared/ui/button";
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { SelectField } from "@/shared/ui/SelectField";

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
import { ConfirmAction } from "@/shared/ui/ConfirmAction";
import { ClubDialog } from "@/shared/ui/ClubDialog";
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
      {candidates.isPending && (
        <StatusMessage state="loading">불러오는 중…</StatusMessage>
      )}
      {[candidates, pairs, players].map(
        (q, i) =>
          q.error && (
            <StatusMessage key={i} state="error">
              {q.error.message}{" "}
              <Button onClick={() => q.refetch()}>다시 시도</Button>
            </StatusMessage>
          ),
      )}
      {candidates.data?.length === 0 && (
        <StatusMessage>현재 승급 대기자가 없습니다.</StatusMessage>
      )}
      {[...groups].map(([code, members]) => (
        <Item key={code}>
          <ItemContent>
            <ItemTitle>{code.replaceAll("_", " ")}</ItemTitle>
            <ul aria-label={`${code.replaceAll("_", " ")} 승급 후보`}>
              {members.map((player) => (
                <li key={player.id} className="wrap-anywhere">
                  {player.name}
                </li>
              ))}
            </ul>
          </ItemContent>
          {admin && members.length >= 3 && (
            <ItemActions>
              <Button onClick={() => setTier(code)}>추첨</Button>
            </ItemActions>
          )}
        </Item>
      ))}
      {pending.length > 0 && (
        <ItemGroup aria-label="진행 중인 승급전">
          <h3>진행 중인 승급전</h3>
          {pending.map((p) => (
            <Item key={p.id}>
              <ItemContent>
                <ItemTitle>
                  {name(p.playerAId)} · {name(p.playerBId)}
                </ItemTitle>
              </ItemContent>
              {admin && (
                <ItemActions>
                  <Button onClick={() => setSelected(p.id)}>대진 관리</Button>
                </ItemActions>
              )}
            </Item>
          ))}
        </ItemGroup>
      )}
      {tier && (
        <ClubDialog title="승급전 추첨" close={close}>
          <p>{tier.replaceAll("_", " ")} 대기자 중 두 선수를 추첨합니다.</p>
          <Button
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
          </Button>
          {action.error && (
            <StatusMessage state="error">{action.error.message}</StatusMessage>
          )}
        </ClubDialog>
      )}
      {pair && admin && (
        <ClubDialog title="승급전 대진" close={close}>
          <p>
            {name(pair.playerAId)} 대 {name(pair.playerBId)}
          </p>
          <form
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
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="Promotions-대국일">대국일</FieldLabel>
                <Input
                  id="Promotions-대국일"
                  required
                  name="date"
                  type="date"
                  defaultValue={today()}
                />
              </Field>
              <SelectField
                name="white"
                label="백 선수"
                placeholder="선수 선택"
                defaultValue={pair.playerAId}
                options={[pair.playerAId, pair.playerBId].map((id) => ({
                  value: id,
                  label: name(id),
                }))}
              />
              <ResultSelect />
              <Button type="submit" disabled={action.isPending}>
                결과 저장
              </Button>
            </FieldGroup>
          </form>
          <ConfirmAction
            label="대진 취소"
            question={"이 대진을 취소할까요?"}
            disabled={action.isPending}
            onConfirm={() =>
              action.mutate(() => cancelPromotion(pair.id), {
                onSuccess: () => setSelected(""),
              })
            }
          />
          {action.error && (
            <StatusMessage state="error">{action.error.message}</StatusMessage>
          )}
        </ClubDialog>
      )}
    </>
  );
}
