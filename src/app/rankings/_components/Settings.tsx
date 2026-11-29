"use client";

import { useState } from "react";
import { buttonStyle } from "@/shared/ui/styles";
import { Dialog } from "@/shared/ui/Dialog";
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
    <Dialog title="랭킹 설정" close={close}>
      <div className="grid grid-cols-[1fr_1.3fr] gap-3.5 max-[901px]:grid-cols-1">
        <PlayerSettings accountId={accountId} />
        <MatchSettings accountId={accountId} />
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <button
          className={buttonStyle}
          disabled={action.isPending}
          onClick={() => {
            if (window.confirm("현재 순위를 오늘의 순위로 확정할까요?"))
              action.mutate(async () => {
                const entry = await confirmRankings();
                setDate(entry.snapshotDate);
              });
          }}
        >
          순위 갱신
        </button>
        {date && <span role="status">{date} 순위를 확정했습니다.</span>}
      </div>
      {action.error && (
        <p className="my-3 wrap-anywhere text-[#9b322e]" role="alert">
          {action.error.message}
        </p>
      )}
    </Dialog>
  );
}
