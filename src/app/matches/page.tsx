import { MatchHistory } from "./_components/MatchHistory";
import { Card, CardHeader, CardTitle } from "@/shared/ui/card";
import { redirect } from "next/navigation";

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
    <Card role="region" aria-label="경기 목록">
      <CardHeader>
        <CardTitle>
          <h1>경기 기록</h1>
        </CardTitle>
      </CardHeader>
      <MatchHistory page={Number(page)} />
    </Card>
  );
}
