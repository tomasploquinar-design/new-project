"use client";

import type { ReactNode } from "react";
import { cta } from "@/content/home";
import { btn } from "@/components/ui/styles";
import { useDemo } from "./Providers";

/** Every "Get a free demo" button opens the same modal form. */
export function DemoButton({
  className = btn.primary,
  children = cta.demo,
  onBeforeOpen,
}: {
  className?: string;
  children?: ReactNode;
  onBeforeOpen?: () => void;
}) {
  const { openDemo } = useDemo();
  return (
    <button type="button" className={className} onClick={() => {
        onBeforeOpen?.();
        openDemo();
      }} aria-haspopup="dialog">
      {children}
    </button>
  );
}
