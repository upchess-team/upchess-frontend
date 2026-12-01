"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";

/** 모든 페이지에서 클럽 홈과 두 기록 화면으로 이동하고 현재 위치를 확인할 수 있게 한다. */
export function SiteHeader() {
  const pathname = usePathname();
  return (
    <header className="border-b border-line bg-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-3 sm:px-6 py-3">
        <Link
          href="/"
          className="font-extrabold tracking-tight"
          aria-label="UPCHESS 홈"
        >
          UPCHESS
        </Link>
        <nav aria-label="주 메뉴" className="flex gap-4 text-sm">
          {[
            { href: "/rankings", label: "클럽 랭킹" },
            { href: "/matches", label: "경기 기록" },
          ].map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              aria-current={pathname === href ? "page" : undefined}
              className="py-1 hover:underline aria-[current=page]:border-b-2 aria-[current=page]:border-ink aria-[current=page]:font-bold"
            >
              {label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
