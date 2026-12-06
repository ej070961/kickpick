"use client";

import { useEffect, useRef } from "react";
import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  isCloseDisabled: boolean;
  onClose: () => void;
};

/** 모바일 등록은 네이티브 모달로 포커스를 가두고 하단에서 표시합니다. */
export const PlayerRegistrationSheet = ({
  children,
  isCloseDisabled,
  onClose,
}: Props) => {
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const element = dialog.current;
    element?.showModal();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      element?.close();
      document.body.style.overflow = previousOverflow;
    };
  }, []);
  const requestClose = () => {
    if (!isCloseDisabled) onClose();
  };
  return (
    <dialog
      ref={dialog}
      aria-label="선수 추가"
      className="bg-card fixed inset-x-0 top-auto bottom-0 m-0 max-h-[90dvh] w-full max-w-none overflow-y-auto rounded-t-2xl p-0 pb-[env(safe-area-inset-bottom)] backdrop:bg-black/45"
      onCancel={(event) => {
        event.preventDefault();
        requestClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          const bounds = event.currentTarget.getBoundingClientRect();
          if (
            event.clientY < bounds.top ||
            event.clientX < bounds.left ||
            event.clientX > bounds.right ||
            event.clientY > bounds.bottom
          )
            requestClose();
        }
      }}
    >
      {children}
    </dialog>
  );
};
