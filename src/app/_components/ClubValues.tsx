import styles from "./HomeSections.module.css";

const values = [
  {
    title: "함께 배우기",
    description: "한 수에 담긴 생각을 나누며 서로에게 배웁니다.",
  },
  {
    title: "서로 존중하기",
    description: "실력과 승패에 앞서, 마주 앉은 사람을 존중합니다.",
  },
  {
    title: "꾸준히 즐기기",
    description: "일상 속에서 체스를 오래 즐길 수 있는 모임을 지향합니다.",
  },
];

export function ClubValues() {
  return (
    <section
      aria-labelledby="values-heading"
      className="border-t border-foreground/20 py-16 sm:py-24"
    >
      <h2
        id="values-heading"
        className="text-3xl font-semibold break-keep sm:text-4xl"
      >
        우리가 추구하는 가치
      </h2>
      <ol className="mt-10 grid gap-6 md:grid-cols-3">
        {values.map((value) => (
          <li
            key={value.title}
            className={`${styles.value} rounded-2xl border border-foreground/20 p-6 sm:p-8`}
          >
            <h3 className="text-2xl font-semibold">{value.title}</h3>
            <p className="mt-4 leading-relaxed break-keep">
              {value.description}
            </p>
          </li>
        ))}
      </ol>
    </section>
  );
}
