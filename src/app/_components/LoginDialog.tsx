"use client";

import { buttonStyle, fieldStyle } from "@/shared/ui/styles";

import { useState, type FormEvent } from "react";
import { register, login } from "@/domains/session/api/mutations";
import { Dialog } from "@/shared/ui/Dialog";

/** 자격 증명을 제출한 뒤 프로필 조회로 권한을 확인한다. */
export function LoginDialog({
  close,
  onLogin,
}: {
  close: () => void;
  onLogin: () => Promise<void>;
}) {
  const [registering, setRegistering] = useState(false);
  const [notice, setNotice] = useState("");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setPending(true);
    setError("");
    try {
      const email = String(form.get("email"));
      const password = String(form.get("password"));
      if (registering) {
        await register(email, password);
        setRegistering(false);
        setNotice("가입했습니다. 이메일과 비밀번호로 로그인하세요.");
        return;
      }
      await login(email, password);
      await onLogin();
      close();
    } catch (error) {
      setError(
        error instanceof Error ? error.message : "로그인에 실패했습니다.",
      );
    } finally {
      setPending(false);
    }
  }
  return (
    <Dialog
      title={registering ? "회원가입" : "로그인"}
      close={() => {
        if (!pending) close();
      }}
    >
      {notice && <p role="status">{notice}</p>}
      <form
        className="mb-3.5 grid gap-2.5 [&>button]:font-bold"
        onSubmit={submit}
      >
        <label className="grid gap-1 text-sm">
          이메일
          <input
            className={fieldStyle}
            name="email"
            type="email"
            autoComplete="username"
            required
            autoFocus
          />
        </label>
        <label className="grid gap-1 text-sm">
          비밀번호
          <input
            className={fieldStyle}
            name="password"
            type="password"
            key={String(registering)}
            autoComplete={registering ? "new-password" : "current-password"}
            required
          />
        </label>
        {registering && (
          <small>비밀번호는 문자와 숫자만 사용해 15~30자로 입력하세요.</small>
        )}
        {error && (
          <p className="my-3 wrap-anywhere text-[#9b322e]" role="alert">
            {error}
          </p>
        )}
        <button className={buttonStyle} disabled={pending}>
          {pending ? "처리 중…" : registering ? "가입하기" : "로그인"}
        </button>
      </form>
      <button
        className={buttonStyle}
        disabled={pending}
        onClick={() => {
          setRegistering(!registering);
          setError("");
          setNotice("");
        }}
      >
        {registering ? "로그인으로 돌아가기" : "회원가입"}
      </button>
    </Dialog>
  );
}
