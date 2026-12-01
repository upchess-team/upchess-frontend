"use client";

import {
  Field,
  FieldLabel,
  FieldGroup,
  FieldDescription,
} from "@/shared/ui/field";
import { Alert, AlertDescription } from "@/shared/ui/alert";
import { Button } from "@/shared/ui/button";
import { Input } from "@/shared/ui/input";

import { useState, type FormEvent } from "react";
import { register, login } from "@/domains/session/api/mutations";
import { ClubDialog } from "@/shared/ui/ClubDialog";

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
    <ClubDialog
      title={registering ? "회원가입" : "로그인"}
      close={() => {
        if (!pending) close();
      }}
    >
      {notice && <p role="status">{notice}</p>}
      <form onSubmit={submit}>
        <FieldGroup>
          <Field>
            <FieldLabel htmlFor="login-email">이메일</FieldLabel>
            <Input
              id="login-email"
              name="email"
              type="email"
              autoComplete="username"
              required
              autoFocus
            />
          </Field>
          <Field>
            <FieldLabel htmlFor="login-password">비밀번호</FieldLabel>
            <Input
              id="login-password"
              aria-describedby={registering ? "password-hint" : undefined}
              name="password"
              type="password"
              key={String(registering)}
              autoComplete={registering ? "new-password" : "current-password"}
              required
            />
            {registering && (
              <FieldDescription id="password-hint">
                특수문자를 1개 이상 포함해 공백 없이 8~30자로 입력하세요.
              </FieldDescription>
            )}
          </Field>
          {error && (
            <Alert variant="destructive">
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}
          <Button type="submit" disabled={pending}>
            {pending ? "처리 중…" : registering ? "가입하기" : "로그인"}
          </Button>
        </FieldGroup>
      </form>
      <Button
        type="button"
        variant="outline"
        disabled={pending}
        onClick={() => {
          setRegistering(!registering);
          setError("");
          setNotice("");
        }}
      >
        {registering ? "로그인으로 돌아가기" : "회원가입"}
      </Button>
    </ClubDialog>
  );
}
