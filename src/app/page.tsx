import type { Metadata } from "next";
import { HomeHero } from "./_components/HomeHero";
import { VisitSection } from "./_components/VisitSection";

export const metadata: Metadata = {
  title: "UPCHESS | 부산 금정구의 주말 체스 클럽",
  description:
    "부산 구서동 업체스 아카데미의 주말 체스 모임 시간과 참가비, 오시는 길을 확인하세요.",
};

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <VisitSection />
    </>
  );
}
