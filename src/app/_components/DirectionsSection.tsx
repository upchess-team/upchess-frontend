import { buttonVariants } from "@/shared/ui/button";
import styles from "./HomeSections.module.css";

export function DirectionsSection() {
  return (
    <section
      aria-labelledby="directions-heading"
      className="border-t border-foreground/20 py-16 sm:py-24"
    >
      <div className="grid gap-8 lg:grid-cols-2 lg:gap-20">
        <h2
          id="directions-heading"
          className="text-3xl font-semibold sm:text-4xl"
        >
          오시는 길
        </h2>
        <div>
          <p className="text-2xl font-semibold">업체스 아카데미</p>
          <address className="mt-4 text-lg leading-relaxed break-keep not-italic">
            부산 금정구 구서중앙로 27, 3층
          </address>
          <div aria-hidden="true" className="my-8 flex items-center gap-3">
            <span className="size-3 shrink-0 rounded-full bg-foreground" />
            <span
              className={`${styles.route} h-px flex-1 origin-left bg-foreground`}
            />
            <span className="size-3 shrink-0 rounded-full border-2 border-foreground" />
          </div>
          <p className="text-lg">두실역에서 도보 3~5분</p>
          <a
            href="tel:0502-5553-7259"
            className={buttonVariants({ variant: "link", className: "mt-3" })}
          >
            시설 전화 0502-5553-7259
          </a>
        </div>
      </div>
    </section>
  );
}
