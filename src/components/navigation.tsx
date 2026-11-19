"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import siteConfig from "@/content/site";
import Clock from "@/components/win95/clock";

/** Win95 taskbar: Start menu, one button per route, and a clock tray. */
export default function Navigation() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const barRef = useRef<HTMLElement>(null);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (barRef.current && !barRef.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <nav ref={barRef} className="w95-taskbar" aria-label="Main">
      {open && (
        <div className="w95-start-menu" role="menu">
          <div className="w95-start-side" aria-hidden="true">
            <span>
              {siteConfig.name}
              <b className="font-normal text-white">95</b>
            </span>
          </div>
          <div className="flex-1">
            {siteConfig.navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                role="menuitem"
                className="w95-menu-item"
                onClick={() => setOpen(false)}
              >
                <span aria-hidden="true">{isActive(item.href) ? "▶" : "▪"}</span>
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      )}

      <button
        type="button"
        className="w95-btn min-w-0 px-2 font-bold"
        aria-expanded={open}
        aria-haspopup="menu"
        onClick={() => setOpen((v) => !v)}
      >
        <span aria-hidden="true">⊞</span> Start
      </button>

      <span className="mx-1 h-6 w-[2px] bg-[#808080] shadow-[1px_0_#fff]" aria-hidden="true" />

      <div className="hidden min-w-0 flex-1 gap-1 overflow-x-auto md:flex">
        {siteConfig.navigation.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            title={item.description}
            aria-current={isActive(item.href) ? "page" : undefined}
            aria-pressed={isActive(item.href)}
            className="w95-btn min-w-[96px] max-w-[160px] justify-start truncate px-2"
          >
            {item.label}
          </Link>
        ))}
      </div>

      <div className="ml-auto flex h-full items-center bg-[#c0c0c0] px-3 text-xs shadow-[inset_1px_1px_#808080,inset_-1px_-1px_#fff]">
        <Clock />
      </div>
    </nav>
  );
}
