import type { ReactNode } from "react";
import { SiteLayout } from "./_components/SiteLayout";
import { Providers } from "./providers";
import "pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css";
import "./globals.css";

/** 모든 화면에 공통 헤더와 푸터, 쿼리 캐시를 제공한다. */
export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ko">
      <body>
        <Providers>
          <SiteLayout>{children}</SiteLayout>
        </Providers>
      </body>
    </html>
  );
}
