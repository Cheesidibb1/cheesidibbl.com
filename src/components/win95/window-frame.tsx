"use client";

import { useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

interface WindowFrameProps {
  title: string;
  children: ReactNode;
  className?: string;
  bodyClassName?: string;
}

/** Win95 window. Minimize collapses the body; close hides it until reopened. */
export default function WindowFrame({ title, children, className, bodyClassName }: WindowFrameProps) {
  const [minimized, setMinimized] = useState(false);
  const [closed, setClosed] = useState(false);

  if (closed) {
    return (
      <button type="button" className="w95-btn w-full justify-start" onClick={() => setClosed(false)}>
        ▫ Reopen {title}
      </button>
    );
  }

  return (
    <div className={cn("w95-window", className)}>
      <div className="w95-titlebar">
        <span className="truncate">{title}</span>
        <span className="flex gap-0.5">
          <button
            type="button"
            className="w95-btn w95-ctrl"
            aria-label={minimized ? "Restore" : "Minimize"}
            aria-pressed={minimized}
            onClick={() => setMinimized((v) => !v)}
          >
            {minimized ? "▫" : "_"}
          </button>
          <button type="button" className="w95-btn w95-ctrl" aria-label="Close" onClick={() => setClosed(true)}>
            ✕
          </button>
        </span>
      </div>
      {!minimized && <div className={cn("p-4 text-black", bodyClassName)}>{children}</div>}
    </div>
  );
}
