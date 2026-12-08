"use client";

import { ChevronDown, Menu, X } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import { nav } from "@/content/home";
import { site } from "@/content/site";
import { DemoButton } from "@/components/demo/DemoButton";
import { NewBadge } from "@/components/ui/Badges";
import { Logo } from "@/components/ui/Logo";
import { btn } from "@/components/ui/styles";

type NavItem = { label: string; href: string; desc: string; isNew?: boolean };

function MenuColumn({
  title,
  items,
  accent,
  onNavigate,
}: {
  title: string;
  items: NavItem[];
  accent: "leaf" | "slate";
  onNavigate: () => void;
}) {
  return (
    <div>
      <p className={`mb-2 px-3 text-xs font-semibold uppercase tracking-[0.14em] ${accent === "leaf" ? "text-leaf" : "text-slate-blue"}`}>
        {title}
      </p>
      <ul>
        {items.map((i) => (
          <li key={i.label}>
            <a href={i.href} onClick={onNavigate} className="block rounded-xl px-3 py-2 hover:bg-cream">
              <span className="flex items-center gap-2 font-medium">
                {i.label}
                {i.isNew && <NewBadge />}
              </span>
              <span className="block text-sm text-ink/70">{i.desc}</span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Nav() {
  const [productOpen, setProductOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const menuId = useId();
  const productRef = useRef<HTMLDivElement>(null);
  const drawerRef = useRef<HTMLDialogElement>(null);

  // Close the mega-menu on outside click or Escape.
  useEffect(() => {
    if (!productOpen) return;
    const onDown = (e: MouseEvent) => {
      if (!productRef.current?.contains(e.target as Node)) setProductOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setProductOpen(false);
        productRef.current?.querySelector("button")?.focus();
      }
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [productOpen]);

  const openDrawer = () => {
    drawerRef.current?.showModal();
    setDrawerOpen(true);
  };
  const closeDrawer = () => drawerRef.current?.close();

  return (
    <header className="sticky top-0 z-40 border-b border-ink/10 bg-white/90 backdrop-blur">
      <nav aria-label="Main" className="mx-auto flex h-[72px] max-w-[1200px] items-center gap-6 px-5 md:px-8">
        <a href="#top" aria-label={`${site.name} home`} className="shrink-0">
          <Logo />
        </a>

        <div className="hidden flex-1 items-center justify-center gap-1 lg:flex">
          <div ref={productRef} className="relative">
            <button
              type="button"
              aria-expanded={productOpen}
              aria-controls={menuId}
              onClick={() => setProductOpen((o) => !o)}
              className="flex items-center gap-1 rounded-full px-3 py-2 text-[15px] font-medium hover:bg-ink/5"
            >
              Product
              <ChevronDown className={`h-4 w-4 transition-transform ${productOpen ? "rotate-180" : ""}`} aria-hidden="true" />
            </button>
            <div
              id={menuId}
              hidden={!productOpen}
              className="absolute left-0 top-full mt-2 w-[620px] rounded-2xl border border-ink/10 bg-white p-4 shadow-lift"
            >
              <div className="grid grid-cols-2 gap-4">
                <MenuColumn title={nav.grow.title} items={nav.grow.items} accent="leaf" onNavigate={() => setProductOpen(false)} />
                <MenuColumn title={nav.operate.title} items={nav.operate.items} accent="slate" onNavigate={() => setProductOpen(false)} />
              </div>
            </div>
          </div>
          {nav.links.map((l) => (
            <a key={l.label} href={l.href} className="rounded-full px-3 py-2 text-[15px] font-medium hover:bg-ink/5">
              {l.label}
            </a>
          ))}
        </div>

        <div className="ml-auto flex items-center gap-2 lg:ml-0">
          <a href={site.loginHref} className="hidden rounded-full px-3 py-2 text-[15px] font-medium hover:bg-ink/5 sm:inline-flex">
            Log in
          </a>
          <span className="hidden sm:block">
            <DemoButton className={`${btn.dark} ${btn.small}`} />
          </span>
          <button
            type="button"
            onClick={openDrawer}
            aria-label="Open menu"
            aria-haspopup="dialog"
            aria-expanded={drawerOpen}
            className="rounded-full p-2 hover:bg-ink/5 lg:hidden"
          >
            <Menu className="h-6 w-6" aria-hidden="true" />
          </button>
        </div>
      </nav>

      {/* Mobile drawer: native <dialog> gives focus trapping and Escape-to-close. */}
      <dialog
        ref={drawerRef}
        aria-label="Menu"
        onClose={() => setDrawerOpen(false)}
        onClick={(e) => {
          if (e.target === e.currentTarget) closeDrawer();
        }}
        className="m-0 ml-auto h-dvh max-h-none w-[min(88vw,380px)] bg-white p-0 text-ink"
      >
        <div className="flex h-full flex-col overflow-y-auto">
          <div className="flex h-16 items-center justify-between border-b border-ink/10 px-5">
            <Logo />
            <button type="button" onClick={closeDrawer} aria-label="Close menu" className="rounded-full p-2 hover:bg-ink/5">
              <X className="h-6 w-6" aria-hidden="true" />
            </button>
          </div>
          <div className="flex-1 space-y-6 px-2 py-6">
            <MenuColumn title={nav.grow.title} items={nav.grow.items} accent="leaf" onNavigate={closeDrawer} />
            <MenuColumn title={nav.operate.title} items={nav.operate.items} accent="slate" onNavigate={closeDrawer} />
            <ul className="border-t border-ink/10 pt-4">
              {nav.links.map((l) => (
                <li key={l.label}>
                  <a href={l.href} onClick={closeDrawer} className="block rounded-xl px-3 py-2.5 font-medium hover:bg-white">
                    {l.label}
                  </a>
                </li>
              ))}
              <li>
                <a href={site.loginHref} className="block rounded-xl px-3 py-2.5 font-medium hover:bg-white">
                  Log in
                </a>
              </li>
            </ul>
          </div>
          <div className="border-t border-ink/10 p-5">
            <DemoButton className={`${btn.dark} w-full`} onBeforeOpen={closeDrawer} />
          </div>
        </div>
      </dialog>
    </header>
  );
}
