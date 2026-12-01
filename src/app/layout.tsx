import type { ReactNode } from "react";
import { SiteHeader } from "./_components/SiteHeader";
import { SiteFooter } from "./_components/SiteFooter";
import { Providers } from "./providers";
import "pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css";
import "./globals.css";

/** 모든 화면에 공통 헤더와 푸터, 쿼리 캐시를 제공한다. */
export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ko">
      <body className="mx-auto flex min-h-dvh w-full max-w-7xl flex-col px-4">
        <Providers>
          <SiteHeader />
          <main className="min-w-0 flex-1 py-4">{children}</main>
          <SiteFooter />
        </Providers>
      </body>
    </html>
  );
}
