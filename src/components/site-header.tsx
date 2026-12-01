"use client";

import { useState, type MouseEvent } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { CONTACT, waLink } from "@/lib/contact";
import { PawGlyph, WhatsAppIcon } from "./icons";

const NAV = [
  { href: "#sobre", label: "Sobre" },
  { href: "#servicos", label: "Serviços" },
  { href: "#como-funciona", label: "Como funciona" },
  { href: "#galeria", label: "Galeria" },
  { href: "#faq", label: "Dúvidas" },
];

// Sticky header is ~77px tall; stop a little below it instead of flush.
const SCROLL_OFFSET = -96;

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  function handleNavClick(event: MouseEvent<HTMLAnchorElement>, href: string) {
    const target = document.querySelector(href);
    if (!target) return;
    event.preventDefault();
    if (window.lenisInstance) {
      window.lenisInstance.scrollTo(href, { offset: SCROLL_OFFSET });
    } else {
      const top = target.getBoundingClientRect().top + window.scrollY + SCROLL_OFFSET;
      window.scrollTo({ top, behavior: "auto" });
    }
    history.pushState(null, "", href);
  }

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link
          href="#top"
          className="group flex min-h-11 items-center gap-2"
          onClick={(event) => {
            setOpen(false);
            handleNavClick(event, "#top");
          }}
        >
          <PawGlyph className="h-6 w-6 text-primary-strong transition-transform duration-300 group-hover:-rotate-12 group-hover:scale-110" />
          <span className="font-display text-lg font-semibold tracking-wide text-foreground">
            {CONTACT.name}
          </span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={(event) => handleNavClick(event, item.href)}
              className="group relative py-1 text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
            >
              {item.label}
              <span
                aria-hidden="true"
                className="absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-primary transition-transform duration-300 ease-out group-hover:scale-x-100"
              />
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href={waLink("Olá, Sylvia! Gostaria de saber mais sobre o cuidado domiciliar para o meu pet.")}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Falar no WhatsApp com a Sylvia"
            className="inline-flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-full bg-primary-strong px-4 py-2 text-sm font-bold text-on-primary shadow-sm transition-[transform,filter] hover:scale-105 hover:brightness-90 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
          >
            <WhatsAppIcon className="h-4 w-4" />
            <span className="sm:hidden">WhatsApp</span>
            <span className="hidden sm:inline">Falar no WhatsApp</span>
          </Link>

          <button
            type="button"
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border text-foreground md:hidden"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="border-t border-border bg-background md:hidden">
          <div className="mx-auto flex max-w-6xl flex-col gap-1 px-6 py-3">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={(event) => {
                  setOpen(false);
                  handleNavClick(event, item.href);
                }}
                className="flex min-h-11 items-center rounded-lg px-2 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-primary"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
