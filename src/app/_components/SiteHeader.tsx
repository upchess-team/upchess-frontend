"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";

/** 심볼과 이름, 두 개의 텍스트 메뉴로 클럽의 공통 탐색을 제공한다. */
export function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="flex h-20 shrink-0 items-center justify-between gap-4">
      <Link
        className="flex shrink-0 items-center gap-2 sm:gap-3"
        href="/"
        aria-label="UPCHESS 홈"
      >
        <Image
          className="size-9 mix-blend-multiply sm:size-11"
          src="/icon.svg"
          width={44}
          height={44}
          alt=""
        />
        <span className="text-base font-semibold tracking-widest sm:text-xl">
          UPCHESS
        </span>
      </Link>
      <nav className="flex items-center gap-4 sm:gap-8" aria-label="주 메뉴">
        {[
          { href: "/rankings", label: "클럽 랭킹" },
          { href: "/matches", label: "경기 기록" },
        ].map(({ href, label }) => (
          <Link
            key={href}
            href={href}
            aria-current={pathname === href ? "page" : undefined}
            className="py-3 text-xs whitespace-nowrap text-foreground/75 underline-offset-8 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 aria-[current=page]:font-semibold aria-[current=page]:text-foreground sm:text-sm"
          >
            {label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
