"use client";

import Link from "next/link";
import { BrandSymbol } from "./BrandSymbol";
import { useQuery } from "@tanstack/react-query";
import { sessionQuery } from "@/domains/session/api/queries";
import { buttonVariants } from "@/shared/ui/button";
import { Tabs, TabsList, TabsTrigger } from "@/shared/ui/tabs";
import { usePathname } from "next/navigation";

// 모바일에서는 캡슐을 낮추고 링크의 위아래 터치 영역은 4px씩 넓힌다.
const headerActionClass =
  "relative max-sm:h-9 max-sm:px-1.5 max-sm:text-xs max-sm:after:absolute max-sm:after:-inset-y-1 max-sm:after:inset-x-0";

/** 심볼과 이름, URL에 따라 선택되는 메뉴로 클럽의 공통 탐색을 제공한다. */
export function SiteHeader() {
  const pathname = usePathname();
  const activeMenu =
    pathname === "/rankings" || pathname === "/matches" ? pathname : null;

  const session = useQuery(sessionQuery);
  return (
    <header className="pointer-events-none sticky top-4 z-20 mt-4 grid h-16 w-full shrink-0 grid-cols-[auto_1fr_auto] items-center gap-1 px-2 min-[400px]:px-4 [&>*]:pointer-events-auto sm:top-6 sm:mt-6 sm:h-20 sm:grid-cols-[1fr_auto_1fr] sm:px-8">
      <Link
        className="col-start-1 row-start-1 flex items-center justify-self-start gap-2 text-foreground transition-colors duration-200 ease-out hover:text-foreground/70 focus-visible:text-foreground/70 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current motion-reduce:transition-none sm:gap-3"
        href="/"
        aria-label="UPCHESS 홈"
      >
        <BrandSymbol />
        <span
          aria-hidden="true"
          className="hidden aspect-[4236/715] w-24 shrink-0 bg-current mask-[url('/hero/upchess.svg')] mask-contain mask-no-repeat md:block"
        />
      </Link>
      <nav
        className="col-start-2 row-start-1 flex items-center justify-self-center"
        aria-label="주 메뉴"
      >
        <Tabs value={activeMenu}>
          <TabsList
            className="max-sm:py-0.5"
            activateOnFocus={false}
            role="group"
            aria-label="페이지 이동"
            aria-orientation={undefined}
          >
            {[
              { href: "/#visit", label: "모임 안내" },
              { href: "/rankings", label: "클럽 랭킹" },
              { href: "/matches", label: "경기 기록" },
            ].map(({ href, label }) => (
              <TabsTrigger
                key={href}
                className={headerActionClass}
                value={href}
                nativeButton={false}
                role="link"
                tabIndex={0}
                aria-selected={undefined}
                aria-current={activeMenu === href ? "page" : undefined}
                render={<Link href={href} />}
              >
                {label}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
      </nav>
      <div className="col-start-3 row-start-1 flex min-w-0 items-center justify-self-end sm:gap-2">
        {session.data ? (
          <span className="max-w-[12vw] truncate text-sm font-medium">
            {session.data.nickname || session.data.email}
          </span>
        ) : (
          <Link
            href="/login"
            className={buttonVariants({
              variant: "ghost",
              className: headerActionClass,
            })}
          >
            로그인
          </Link>
        )}
      </div>
    </header>
  );
}
