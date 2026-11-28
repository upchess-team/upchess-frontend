"use client";

import { buttonStyle } from "./styles";

import { useEffect, useRef, type ReactNode } from "react";

/** 기본 대화상자의 포커스 이동과 Escape 닫기를 사용한다. */
export function Dialog({
  title,
  close,
  children,
}: {
  title: string;
  close: () => void;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current!;
    dialog.showModal();
    return () => dialog.close();
  }, []);
  return (
    <dialog
      className="m-auto max-h-[88vh] max-w-[min(960px,94vw)] overflow-auto border border-line bg-white p-[22px] text-ink backdrop:bg-black/36"
      ref={ref}
      aria-label={title}
      onCancel={(event) => {
        event.preventDefault();
        close();
      }}
    >
      <header className="mb-[15px] flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-2xl font-bold">{title}</h2>
        <button className={buttonStyle} aria-label="닫기" onClick={close}>
          ×
        </button>
      </header>
      {children}
    </dialog>
  );
}
