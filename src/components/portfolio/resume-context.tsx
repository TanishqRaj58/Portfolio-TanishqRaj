"use client";

import { createContext, useCallback, useContext, useMemo, useState } from "react";
import { ResumeModal } from "./resume-modal";

type ResumeContextValue = {
  isOpen: boolean;
  openResume: () => void;
  closeResume: () => void;
};

const ResumeContext = createContext<ResumeContextValue | null>(null);

export function ResumeProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);

  const openResume = useCallback(() => setIsOpen(true), []);
  const closeResume = useCallback(() => setIsOpen(false), []);

  const value = useMemo(
    () => ({ isOpen, openResume, closeResume }),
    [isOpen, openResume, closeResume],
  );

  return (
    <ResumeContext.Provider value={value}>
      {children}
      <ResumeModal open={isOpen} onClose={closeResume} />
    </ResumeContext.Provider>
  );
}

export function useResume() {
  const ctx = useContext(ResumeContext);
  if (!ctx) {
    throw new Error("useResume must be used inside ResumeProvider");
  }
  return ctx;
}
