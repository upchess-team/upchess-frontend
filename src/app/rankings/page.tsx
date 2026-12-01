import type { Metadata } from "next";
import { ClubBoard } from "./_components/ClubBoard";

export const metadata: Metadata = { title: "클럽 랭킹 | UPCHESS" };

/** 클럽의 실제 랭킹과 승급 대기 현황을 랭킹 페이지에 표시한다. */
export default function RankingsPage() {
  return <ClubBoard />;
}
