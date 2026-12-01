"use client";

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
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { ConfirmAction } from "@/shared/ui/ConfirmAction";
import { SelectField } from "@/shared/ui/SelectField";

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
    <FieldSet disabled={action.isPending}>
      <FieldLegend>선수 / 랭크</FieldLegend>
      <form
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
        <FieldGroup>
          <Field>
            <FieldLabel htmlFor="PlayerSettings-새-선수-이름">
              새 선수 이름
            </FieldLabel>
            <Input id="PlayerSettings-새-선수-이름" name="name" required />
          </Field>
          <Button type="submit">선수 추가</Button>
        </FieldGroup>
      </form>
      {players.error && (
        <StatusMessage state="error">{players.error.message}</StatusMessage>
      )}
      <SelectField
        label="관리할 선수"
        placeholder="선수 선택"
        value={id || null}
        onValueChange={(value) => {
          setId(value ?? "");
          action.reset();
        }}
        options={(players.data ?? []).map((p) => ({
          value: p.id,
          label: p.name + " · " + p.tierCode.replaceAll("_", " "),
        }))}
      />
      {player && (
        <FieldGroup key={player.id}>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              const name = String(
                new FormData(e.currentTarget).get("name"),
              ).trim();
              action.mutate(() => renamePlayer(id, name));
            }}
          >
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="PlayerSettings-선수-이름">
                  선수 이름
                </FieldLabel>
                <Input
                  id="PlayerSettings-선수-이름"
                  name="name"
                  required
                  defaultValue={player.name}
                />
              </Field>
              <Button type="submit">이름 저장</Button>
            </FieldGroup>
          </form>
          {tiers.error && (
            <StatusMessage state="error">{tiers.error.message}</StatusMessage>
          )}
          <form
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
            <FieldGroup>
              <SelectField
                name="tier"
                label="목표 티어"
                placeholder="티어 선택"
                required
                options={(tiers.data ?? [])
                  .filter(
                    (t) =>
                      weight !== undefined && Math.abs(t.weight - weight) === 1,
                  )
                  .map((t) => ({
                    value: t.code,
                    label: t.code.replaceAll("_", " "),
                  }))}
              />
              <Field>
                <FieldLabel htmlFor="PlayerSettings-변경-사유">
                  변경 사유
                </FieldLabel>
                <Input id="PlayerSettings-변경-사유" required name="reason" />
              </Field>
              <Button type="submit">티어 변경</Button>
            </FieldGroup>
          </form>
          <ConfirmAction
            label="선수 숨기기"
            question={`${player.name} 선수를 랭킹에서 숨길까요?`}
            disabled={action.isPending}
            onConfirm={() =>
              action.mutate(() => hidePlayer(id), {
                onSuccess: () => setId(""),
              })
            }
          />
        </FieldGroup>
      )}
      {action.error && (
        <StatusMessage state="error">{action.error.message}</StatusMessage>
      )}
      {action.isSuccess && <p role="status">반영했습니다.</p>}
    </FieldSet>
  );
}
