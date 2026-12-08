"use client";

import { MotionConfig } from "framer-motion";
import { createContext, useCallback, useContext, useRef, useState, type ReactNode } from "react";
import { DemoModal } from "./DemoModal";

interface DemoContextValue {
  openDemo: () => void;
}

const DemoContext = createContext<DemoContextValue | null>(null);

export function useDemo() {
  const ctx = useContext(DemoContext);
  if (!ctx) throw new Error("useDemo must be used inside <Providers>");
  return ctx;
}

export function Providers({ children }: { children: ReactNode }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  // Bumping the key remounts the form so every open starts fresh.
  const [formKey, setFormKey] = useState(0);

  const openDemo = useCallback(() => {
    setFormKey((k) => k + 1);
    dialogRef.current?.showModal();
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <DemoContext.Provider value={{ openDemo }}>
        {children}
        <DemoModal ref={dialogRef} formKey={formKey} />
      </DemoContext.Provider>
    </MotionConfig>
  );
}
