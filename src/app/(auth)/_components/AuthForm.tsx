"use client";

import {
  Field,
  FieldLabel,
  FieldGroup,
  FieldDescription,
} from "@/shared/ui/field";
import { Alert, AlertDescription } from "@/shared/ui/alert";
import { Button, buttonVariants } from "@/shared/ui/button";
import { Input } from "@/shared/ui/input";

import { useState, type FormEvent } from "react";
import { register, login } from "@/domains/session/api/mutations";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useQueryClient } from "@tanstack/react-query";
import { fetchProfile, sessionQuery } from "@/domains/session/api/queries";

/** 자격 증명을 제출한 뒤 프로필 조회로 권한을 확인한다. */
export function AuthForm({
  mode,
  registered = false,
}: {
  mode: "login" | "register";
  registered?: boolean;
}) {
  const registering = mode === "register";
  const router = useRouter();
  const cache = useQueryClient();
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
        router.replace("/login?registered=1");
        return;
      }
      await login(email, password);
      cache.setQueryData(sessionQuery.queryKey, await fetchProfile());
      router.replace("/");
    } catch (error) {
      setError(
        error instanceof Error ? error.message : "요청을 완료하지 못했습니다.",
      );
      setPending(false);
    }
  }
  return (
    <section className="mx-auto grid w-full max-w-sm gap-6 py-8 sm:py-16">
      <h1 className="text-2xl font-semibold">
        {registering ? "회원가입" : "로그인"}
      </h1>
      {registered && (
        <p role="status">가입했습니다. 이메일과 비밀번호로 로그인하세요.</p>
      )}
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
            />
          </Field>
          <Field>
            <FieldLabel htmlFor="login-password">비밀번호</FieldLabel>
            <Input
              id="login-password"
              aria-describedby={registering ? "password-hint" : undefined}
              name="password"
              type="password"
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
            {pending ? "처리 중…" : registering ? "가입하기" : "Log in"}
          </Button>
        </FieldGroup>
      </form>
      {registering ? (
        <Link className={buttonVariants({ variant: "outline" })} href="/login">
          Log in
        </Link>
      ) : (
        <p className="flex flex-wrap items-center justify-center gap-x-1 text-sm text-muted-foreground">
          아직 계정이 없으신가요?
          <Link
            className={buttonVariants({ variant: "link", className: "px-1" })}
            href="/register"
          >
            회원가입
          </Link>
        </p>
      )}
    </section>
  );
}
