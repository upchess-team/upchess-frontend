import type { ReactNode } from "react";
import { Providers } from "./providers";
import "./globals.css";

/** 모든 화면에 공통 문서 언어와 쿼리 캐시를 제공한다. */
export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ko">
      <body className="bg-board font-club leading-normal text-ink">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
