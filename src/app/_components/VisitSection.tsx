import { buttonVariants } from "@/shared/ui/button";
import styles from "./HomeSections.module.css";

/** 로그인과 클라이언트 로딩 없이 첫 HTML에서 방문 정보를 제공한다. */
export function VisitSection() {
  return (
    <section
      id="visit"
      aria-labelledby="visit-heading"
      className="scroll-mt-28 border-t border-foreground/20 py-16 sm:scroll-mt-36 sm:py-24"
    >
      <div className="grid gap-8 lg:grid-cols-2 lg:gap-20">
        <h2 id="visit-heading" className="text-3xl font-semibold sm:text-4xl">
          모임 안내
        </h2>
        <div>
          <dl className="space-y-6">
            <div className={styles.meeting}>
              <dt className="text-sm font-medium">모임 시간</dt>
              <dd className="mt-2 text-xl font-semibold">토·일 12시 시작</dd>
              <dd className="mt-3 leading-relaxed break-keep">
                주말 모임은 19시까지, 시설 영업은 18시까지로 안내돼 있어요. 첫
                방문 전에는 모임 장소와 종료 시각, 사전 신청 여부를 문의해
                주세요.
              </dd>
            </div>
            <div className={styles.meeting}>
              <dt className="text-sm font-medium">이용료</dt>
              <dd className="mt-2 text-xl font-semibold">
                하루 10,000원 · 월 20,000원
              </dd>
            </div>
          </dl>
          <div
            className="mt-8 flex flex-wrap gap-3"
            aria-label="모임 문의 채널"
          >
            <a
              href="https://www.instagram.com/upchess_busan/"
              className={buttonVariants()}
            >
              인스타그램
            </a>
            <a
              href="https://pf.kakao.com/_xlxkzxkn"
              className={buttonVariants({ variant: "outline" })}
            >
              카카오 채널
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
