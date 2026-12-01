import { MatchHistory } from "./_components/MatchHistory";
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
    <div className="mx-auto w-full max-w-7xl px-3 py-5 sm:px-6 sm:py-10">
      <h1 className="mb-5 text-2xl font-bold tracking-tight sm:text-4xl">
        경기 기록
      </h1>
      <section
        aria-label="경기 목록"
        className="overflow-hidden rounded-xl border border-line bg-white"
      >
        <MatchHistory page={Number(page)} />
      </section>
    </div>
  );
}
