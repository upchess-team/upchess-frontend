import Link from "next/link";

/** 모든 페이지에서 클럽 홈과 랭킹으로 이동할 수 있게 한다. */
export function SiteHeader() {
  return (
    <header className="border-b border-line bg-white">
      <div className="mx-auto flex max-w-[1540px] items-center justify-between px-[18px] py-3 max-[901px]:px-3">
        <Link href="/" className="font-bold" aria-label="UPCHESS 홈">
          UPCHESS
        </Link>
        <nav aria-label="주 메뉴">
          <Link href="/rankings" className="text-sm hover:underline">
            클럽 랭킹
          </Link>
        </nav>
      </div>
    </header>
  );
}
