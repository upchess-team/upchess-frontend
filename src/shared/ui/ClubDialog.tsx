"use client";

import type { ReactNode } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "./dialog";

/** 저장 중 닫기 제한을 유지하고 관리 화면에서는 넓은 대화상자를 제공한다. */
export function ClubDialog({
  title,
  close,
  children,
  wide = false,
}: {
  title: string;
  close: () => void;
  children: ReactNode;
  wide?: boolean;
}) {
  return (
    <Dialog
      open
      disablePointerDismissal
      onOpenChange={(open) => {
        if (!open) close();
      }}
    >
      <DialogContent
        className={
          wide
            ? "max-h-[calc(100dvh-2rem)] overflow-y-auto sm:max-w-4xl"
            : "max-h-[calc(100dvh-2rem)] overflow-y-auto"
        }
      >
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
        </DialogHeader>
        {children}
      </DialogContent>
    </Dialog>
  );
}
