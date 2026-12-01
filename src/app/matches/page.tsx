import type { Metadata } from "next";
import { MatchHistory } from "./_components/MatchHistory";
import { RecordPageHeader } from "../_components/RecordPageHeader";
import { Card } from "@/shared/ui/card";
import { redirect } from "next/navigation";

export const metadata: Metadata = { title: "경기 기록 | UPCHESS" };

/** 공유 링크로 접근해도 서버가 지원하는 경기 기록 페이지를 복원한다. */
export default async function MatchesPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string | string[] }>;
}) {
  const { page = "1" } = await searchParams;
  if (
    typeof page !== "string" ||
    !/^[1-9]\d*$/.test(page) ||
    Number(page) > 2147483647
  )
    redirect("/matches");

  return (
    <div className="grid gap-8 py-8 sm:gap-12 sm:py-12">
      <RecordPageHeader
        title="경기 기록"
        description="클럽의 일반전과 승급전 결과를 최근 경기순으로 확인하세요."
      />
      <Card role="region" aria-label="경기 목록" className="min-w-0">
        <MatchHistory page={Number(page)} />
      </Card>
    </div>
  );
}
