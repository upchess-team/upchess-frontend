"use client";

import { StatusMessage } from "@/shared/ui/StatusMessage";
import { useState } from "react";

import { ConfirmAction } from "@/shared/ui/ConfirmAction";
import { ClubDialog } from "@/shared/ui/ClubDialog";
import { useClubAction } from "./useClubAction";
import { confirmRankings } from "@/domains/club/api/mutations";
import { PlayerSettings } from "./PlayerSettings";
import { MatchSettings } from "./MatchSettings";

/** 서버 관리자에게 선수 편집, 경기 입력, 당일 순위 확정을 제공한다. */
export function Settings({
  close,
  accountId,
}: {
  close: () => void;
  accountId: string;
}) {
  const action = useClubAction();
  const [date, setDate] = useState("");
  return (
    <ClubDialog wide title="랭킹 설정" close={close}>
      <div className="grid items-start gap-6 md:grid-cols-2">
        <PlayerSettings accountId={accountId} />
        <MatchSettings accountId={accountId} />
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <ConfirmAction
          label="순위 갱신"
          question={"현재 순위를 오늘의 순위로 확정할까요?"}
          disabled={action.isPending}
          onConfirm={() =>
            action.mutate(async () => {
              const entry = await confirmRankings();
              setDate(entry.snapshotDate);
            })
          }
        />
        {date && <span role="status">{date} 순위를 확정했습니다.</span>}
      </div>
      {action.error && (
        <StatusMessage state="error">{action.error.message}</StatusMessage>
      )}
    </ClubDialog>
  );
}
