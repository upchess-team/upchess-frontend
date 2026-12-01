"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import { SiteHeader } from "./SiteHeader";
import { SiteFooter } from "./SiteFooter";

/** 모든 화면의 콘텐츠를 같은 폭에 맞추고 홈 배경은 양옆까지 채운다. */
export function SiteLayout({ children }: { children: ReactNode }) {
  const isHome = usePathname() === "/";

  return (
    <div className={isHome ? "bg-hero bg-hero-lighting" : undefined}>
      <div className="mx-auto flex min-h-dvh w-full max-w-site flex-col px-4 sm:px-8">
        <SiteHeader />
        <main className={isHome ? "min-w-0 flex-1" : "min-w-0 flex-1 py-4"}>
          {children}
        </main>
        <SiteFooter />
      </div>
    </div>
  );
}
