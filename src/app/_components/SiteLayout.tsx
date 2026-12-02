"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import { SiteHeader } from "./SiteHeader";
import { SiteFooter } from "./SiteFooter";

/** 모든 화면의 콘텐츠를 같은 폭에 맞추고 홈 배경은 양옆까지 채운다. */
export function SiteLayout({ children }: { children: ReactNode }) {
  const isHome = usePathname() === "/";

  return (
    <div
      className={
        isHome
          ? "@container flex min-h-dvh flex-col bg-(color:--palette-hero-paper) bg-[radial-gradient(ellipse_52%_46svh_at_69%_47svh,var(--palette-hero-light),transparent)]"
          : "flex min-h-dvh flex-col"
      }
    >
      <SiteHeader />
      <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col px-4 sm:px-8">
        <main className={isHome ? "min-w-0 flex-1" : "min-w-0 flex-1 py-4"}>
          {children}
        </main>
        <SiteFooter />
      </div>
    </div>
  );
}
