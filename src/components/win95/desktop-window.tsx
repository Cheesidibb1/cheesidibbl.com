"use client";

import { useState, type ReactNode } from "react";
import { usePathname, useRouter } from "next/navigation";

/** The big browser-style window that hosts every route on the teal desktop. */
export default function DesktopWindow({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [minimized, setMinimized] = useState(false);
  const [maximized, setMaximized] = useState(false);

  const path = pathname === "/" ? "" : pathname.replace(/\//g, "\\");

  return (
    <div className="p-3 sm:p-4">
      <div className={`w95-window mx-auto ${maximized ? "max-w-none" : "max-w-7xl"}`}>
        <div className="w95-titlebar">
          <span className="truncate">C:\cheesidibbl{path}</span>
          <span className="flex gap-0.5">
            <button
              type="button"
              className="w95-btn w95-ctrl"
              aria-label={minimized ? "Restore" : "Minimize"}
              aria-pressed={minimized}
              onClick={() => setMinimized((v) => !v)}
            >
              _
            </button>
            <button
              type="button"
              className="w95-btn w95-ctrl"
              aria-label={maximized ? "Restore width" : "Maximize"}
              aria-pressed={maximized}
              onClick={() => setMaximized((v) => !v)}
            >
              ▫
            </button>
            <button type="button" className="w95-btn w95-ctrl" aria-label="Close (go home)" onClick={() => router.push("/")}>
              ✕
            </button>
          </span>
        </div>
        {!minimized && <div className="w95-content w95-sunken w95-sunken--gray mt-[3px]">{children}</div>}
        {minimized && <p className="p-3 text-sm">Window minimized. Click _ to restore.</p>}
      </div>
    </div>
  );
}
