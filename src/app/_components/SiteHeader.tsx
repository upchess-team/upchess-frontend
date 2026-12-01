"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import clubLogo from "../../../design-decisions/assets/brand/logo.png";
import { cn } from "cn";
import { buttonVariants } from "@/shared/ui/button";
import { Item, ItemActions, ItemContent, ItemMedia } from "@/shared/ui/item";

/** 현재 페이지와 홈으로 이동할 수 있는 공통 메뉴를 제공한다. */
export function SiteHeader() {
  const pathname = usePathname();
  return (
    <header>
      <Item>
        <ItemContent>
          <Link className="w-fit" href="/" aria-label="UPCHESS 홈">
            <ItemMedia variant="image">
              <Image src={clubLogo} width={40} height={40} alt="UPCHESS" />
            </ItemMedia>
          </Link>
        </ItemContent>
        <ItemActions>
          <nav aria-label="주 메뉴">
            {[
              { href: "/rankings", label: "클럽 랭킹" },
              { href: "/matches", label: "경기 기록" },
            ].map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                aria-current={pathname === href ? "page" : undefined}
                className={cn(
                  buttonVariants({
                    variant: pathname === href ? "outline" : "ghost",
                  }),
                )}
              >
                {label}
              </Link>
            ))}
          </nav>
        </ItemActions>
      </Item>
    </header>
  );
}
