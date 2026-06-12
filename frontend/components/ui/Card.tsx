"use client";

import { cn } from "@/lib/utils";
import { ReactNode } from "react";

/**
 * v3.1 Glassmorphic Card
 */
export function Card({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn(
      "bg-slate-900/50 backdrop-blur-xl border border-slate-700/50 rounded-2xl p-6 shadow-xl",
      className
    )}>
      {children}
    </div>
  );
}
