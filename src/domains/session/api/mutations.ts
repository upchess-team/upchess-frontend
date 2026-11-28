import {
  api,
  auth,
  body,
  replaceSession,
  endSession,
} from "@/shared/api/client";

/** 가입 후에는 사용자가 새 자격 증명으로 로그인한다. */
export function register(email: string, password: string) {
  return api.POST("/api/auth/register", { body: { email, password } });
}

/** 서버가 발급한 액세스 토큰을 현재 탭의 세션에 적용한다. */
export function login(email: string, password: string) {
  return replaceSession(async () => {
    const session = await body(
      auth.POST("/api/auth/login", { body: { email, password } }),
    );
    return session.accessToken;
  });
}

/** 서버 세션 종료가 성공한 뒤 현재 탭의 인증을 해제한다. */
export function logout() {
  return endSession(() => auth.POST("/api/auth/logout"));
}
