import type { ReactNode } from "react";
import { Alert, AlertDescription } from "./alert";
import { Empty, EmptyDescription } from "./empty";
import { Spinner } from "./spinner";

/** 빈 목록, 로딩, 오류를 같은 위치에서 상태에 맞게 읽을 수 있게 한다. */
export function StatusMessage({
  children,
  state = "empty",
}: {
  children: ReactNode;
  state?: "empty" | "loading" | "error";
}) {
  if (state === "error")
    return (
      <Alert variant="destructive">
        <AlertDescription>{children}</AlertDescription>
      </Alert>
    );
  return (
    <Empty role="status">
      {state === "loading" && <Spinner aria-hidden="true" />}
      <EmptyDescription>{children}</EmptyDescription>
    </Empty>
  );
}
