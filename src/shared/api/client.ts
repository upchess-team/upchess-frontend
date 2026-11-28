import createClient from "openapi-fetch";
import type { paths } from "./schema";

const baseUrl = process.env.NEXT_PUBLIC_API_ORIGIN ?? "http://localhost:3001";
const options = { baseUrl, credentials: "include" as const };
let token: string | null = null;
let generation = 0;
let signingOut = false;
let renewal: Promise<string | null> | undefined;

/** HTTP 상태를 보존해 비공개 랭킹과 통신 장애를 구분한다. */
export class ApiError extends Error {
  constructor(
    readonly status: number,
    message: string,
  ) {
    super(message);
  }
}

async function check(response: Response) {
  if (response.ok) return response;
  const detail = await response
    .clone()
    .json()
    .catch(() => null);
  const message = detail?.message;
  throw new ApiError(
    response.status,
    Array.isArray(message)
      ? message.join(" ")
      : message || `요청에 실패했습니다 (${response.status}).`,
  );
}

/** 세션 요청은 액세스 토큰 재시도에서 제외한다. */
export const auth = createClient<paths>(options);
auth.use({ onResponse: ({ response }) => check(response) });

/** 동시에 만료된 요청들이 하나의 쿠키 갱신을 공유한다. */
export function renewSession() {
  renewal ??= auth
    .POST("/api/auth/refresh")
    .then(({ data }) => (token = data!.accessToken))
    .catch((error: unknown) => {
      if (!(error instanceof ApiError) || error.status !== 401) throw error;
      const wasAuthenticated = token !== null;
      token = null;
      if (wasAuthenticated)
        window.dispatchEvent(new Event("club-session-ended"));
      return null;
    })
    .finally(() => {
      renewal = undefined;
    });
  return renewal;
}

/** 토큰 교체 전에 진행 중인 쿠키 갱신을 마친다. */
export async function replaceSession(requestToken: () => Promise<string>) {
  await renewal;
  const next = await requestToken();
  generation += 1;
  token = next;
}

/** 로그아웃 중에는 이전 계정 요청이 새 토큰을 발급받지 않게 한다. */
export async function endSession(revoke: () => Promise<unknown>) {
  signingOut = true;
  try {
    await renewal;
    await revoke();
    generation += 1;
    token = null;
  } finally {
    signingOut = false;
  }
}

/** 인증된 요청이 만료되면 쿠키를 갱신하고 같은 본문으로 한 번 재시도한다. */
export const api = createClient<paths>({
  ...options,
  fetch: async (request: Request) => {
    const sent = token;
    const account = generation;
    if (!sent) return check(await fetch(request));
    request.headers.set("Authorization", `Bearer ${sent}`);
    const retry = request.clone();
    const response = await fetch(request);
    if (response.status !== 401 || signingOut || account !== generation)
      return check(response);
    const next = token === sent ? await renewSession() : token;
    if (!next || signingOut || account !== generation) return check(response);
    retry.headers.set("Authorization", `Bearer ${next}`);
    return check(await fetch(retry));
  },
});

/** 본문을 반환하는 조회의 성공 타입을 쿼리 캐시에 전달한다. */
export async function body<T>(request: Promise<{ data?: T }>): Promise<T> {
  const { data } = await request;
  if (data === undefined) throw new Error("응답 데이터가 비어 있습니다.");
  return data;
}
