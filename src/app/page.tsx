import Link from "next/link";
import { buttonVariants } from "@/shared/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/shared/ui/tabs";
import { HomeHero } from "./_components/HomeHero";

const sections = [
  {
    value: "rankings",
    label: "클럽 랭킹",
    description: "클럽 선수들의 현재 순위와 티어를 확인하세요.",
    href: "/rankings",
    action: "랭킹 보기",
  },
  {
    value: "matches",
    label: "경기 기록",
    description: "일반전과 승급전의 대진과 결과를 확인하세요.",
    href: "/matches",
    action: "기록 보기",
  },
];

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <div className="grid min-h-[65svh] place-items-center px-4">
        <Tabs defaultValue="rankings" className="items-center gap-6 text-center">
          <TabsList aria-label="클럽 둘러보기">
            {sections.map(({ value, label }) => (
              <TabsTrigger key={value} value={value}>{label}</TabsTrigger>
            ))}
          </TabsList>
          {sections.map(({ value, description, href, action }) => (
            <TabsContent key={value} value={value}>
              <p className="mb-4 break-keep">{description}</p>
              <Link className={buttonVariants()} href={href}>{action}</Link>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </>
  );
}
