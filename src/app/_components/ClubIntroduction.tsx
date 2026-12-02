import styles from "./HomeSections.module.css";

export function ClubIntroduction() {
  return (
    <section
      aria-labelledby="club-heading"
      className="border-t border-foreground/20 py-16 sm:py-24"
    >
      <div className="grid gap-8 lg:grid-cols-2 lg:gap-20">
        <h2 id="club-heading" className="text-3xl font-semibold sm:text-4xl">
          클럽 소개
        </h2>
        <div>
          <p
            className={`${styles.introduction} text-2xl leading-relaxed font-medium break-keep sm:text-3xl`}
          >
            주말, 체스판을 사이에 두고 만나는 곳.
          </p>
          <p className="mt-6 text-lg leading-relaxed break-keep">
            UPCHESS는 부산 금정구의 주말 체스 클럽입니다. 구서동 업체스
            아카데미에 모여 체스를 두고, 서로의 생각을 나눕니다.
          </p>
        </div>
      </div>
    </section>
  );
}
