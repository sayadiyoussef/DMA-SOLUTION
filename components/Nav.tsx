"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "@/components/Logo";
import { cn } from "@/components/cn";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { site } from "@/content/site";

const links = [
  { href: site.routes.solution, label: "DMA Solutions" },
  { href: site.routes.modules, label: "Modules" },
  { href: site.routes.secteurs, label: "Secteurs" },
  { href: site.routes.ressources, label: "Ressources" },
  { href: site.routes.contact, label: "Demander une démo" },
];

export function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/60 bg-white/80 backdrop-blur">
      <div className="container-page flex h-16 items-center justify-between">
        <Link href={site.routes.home} className="group flex items-center gap-3">
          <Logo />
          <span className="hidden text-xs text-slate-500 sm:inline">
            ERP médical modulaire 360°
          </span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {links.map((l) => {
            const active = pathname === l.href || pathname?.startsWith(l.href + "/");
            const isCTA = l.href === site.routes.contact;
            return (
              <Link
                key={l.href}
                href={l.href}
                className={cn(
                  "rounded-xl px-3 py-2 text-sm transition",
                  active ? "bg-slate-900 text-white" : "text-slate-700 hover:bg-slate-50",
                  isCTA && !active ? "border border-slate-200 bg-white hover:bg-slate-50" : ""
                )}
              >
                {l.label}
              </Link>
            );
          })}
        </nav>

        <button
          className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Ouvrir le menu"
        >
          {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          Menu
        </button>
      </div>

      {open && (
        <div className="border-t border-slate-200/60 bg-white md:hidden">
          <div className="container-page flex flex-col gap-1 py-3">
            {links.map((l) => {
              const active = pathname === l.href || pathname?.startsWith(l.href + "/");
              return (
                <Link
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "rounded-xl px-3 py-2 text-sm transition",
                    active ? "bg-slate-900 text-white" : "text-slate-700 hover:bg-slate-50"
                  )}
                >
                  {l.label}
                </Link>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
}
