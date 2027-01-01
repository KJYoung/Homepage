import { ReactNode, useLayoutEffect, useRef } from "react";
import styled from "styled-components";

type ImageDialogProps = {
  label: string;
  onClose: () => void;
  children: ReactNode;
};

export function ImageDialog({ label, onClose, children }: ImageDialogProps) {
  const dialog = useRef<HTMLDialogElement>(null);

  useLayoutEffect(() => {
    const element = dialog.current!;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    element.showModal();
    return () => {
      element.close();
      document.body.style.overflow = overflow;
    };
  }, []);

  return (
    <Dialog
      ref={dialog}
      aria-label={label}
      onCancel={event => { event.preventDefault(); onClose(); }}
      onClick={event => { if (event.target === event.currentTarget) onClose(); }}
    >
      {children}
    </Dialog>
  );
}

const Dialog = styled.dialog`
  margin: auto;
  border: none;
  padding: 0;
  background: transparent;
  color: inherit;
  max-width: 100vw;
  max-height: 100vh;
  max-height: 100dvh;
  overscroll-behavior: contain;

  &::backdrop { background: var(--color-overlay-strong); }
`;
