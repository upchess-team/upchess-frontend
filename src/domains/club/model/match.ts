/** 전적과 승급전의 백 기준 결과 코드를 화면 문구에 대응시킨다. */
export const results = {
  A_WIN: "백 승",
  DRAW: "무승부",
  B_WIN: "흑 승",
} as const;

/** 폼의 결과를 서버가 허용하는 세 값으로 제한한다. */
export function matchResult(value: unknown): keyof typeof results {
  if (value === "A_WIN" || value === "DRAW" || value === "B_WIN") return value;
  throw new Error("경기 결과를 선택하세요.");
}

/** 한국 시간 기준 경기 날짜를 입력 초깃값으로 사용한다. */
export function today() {
  return new Intl.DateTimeFormat("sv-SE", { timeZone: "Asia/Seoul" }).format(
    new Date(),
  );
}
