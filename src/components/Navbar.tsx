"use client";

import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { site } from "@/data/site";
import { handleHashLinkClick } from "@/lib/scroll-to-hash";
import { CvDownload } from "./CvDownload";
import { LanguageToggle } from "./LanguageToggle";
import { useLocale } from "./LocaleProvider";
import { ThemeToggle } from "./ThemeToggle";

const SECTION_IDS = [
  "sobre-mi",
  "proyectos",
  "como-trabajo",
  "stack",
  "experiencia",
  "contacto",
] as const;

export function Navbar() {
  const { t } = useLocale();
  const [open, setOpen] = useState(false);
  const [overHero, setOverHero] = useState(true);
  const [active, setActive] = useState("");

  const navItems = [
    { id: "sobre-mi", label: t.nav.about },
    { id: "proyectos", label: t.nav.projects },
    { id: "stack", label: t.nav.stack },
    { id: "experiencia", label: t.nav.experience },
    { id: "contacto", label: t.nav.contact },
  ];

  useEffect(() => {
    document.documentElement.classList.toggle("nav-open", open);
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.documentElement.classList.remove("nav-open");
    };
  }, [open]);

  useEffect(() => {
    // The bar turns solid once the navy part of the hero has scrolled away.
    const onScroll = () => setOverHero(window.scrollY < window.innerHeight * 0.2);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
          else setActive((id) => (id === entry.target.id ? "" : id));
        }
      },
      { rootMargin: "-45% 0px -55% 0px" },
    );
    for (const id of SECTION_IDS) {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    }
    return () => observer.disconnect();
  }, []);

  const light = overHero && !open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        light
          ? "text-white"
          : `text-text ${open ? "bg-bg" : "bg-bg/85 backdrop-blur-lg"}`
      }`}
    >
      <div className="container-page flex h-16 items-center justify-between gap-4 lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,2.9fr)] lg:gap-8">
        <a
          href="#inicio"
          onClick={(event) => handleHashLinkClick(event, () => setOpen(false))}
          className="text-lg font-bold tracking-[-0.03em]"
        >
          {site.name}
        </a>

        <div className="flex items-center justify-between gap-6">
          <nav
            className="hidden items-center gap-6 text-sm font-medium lg:flex"
            aria-label={t.nav.primary}
          >
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={active === item.id ? "location" : undefined}
                onClick={(event) => handleHashLinkClick(event)}
                className="transition-opacity duration-200 hover:opacity-100 aria-[current=location]:underline aria-[current=location]:decoration-2 aria-[current=location]:underline-offset-8"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <LanguageToggle />
            <ThemeToggle />
            <CvDownload />
          </div>

          <button
            type="button"
            className="-mr-2 inline-flex size-11 items-center justify-center lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? t.nav.menuClose : t.nav.menuOpen}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? (
              <X className="size-6" aria-hidden />
            ) : (
              <Menu className="size-6" aria-hidden />
            )}
          </button>
        </div>
      </div>

      {open ? (
        <div
          id="mobile-nav"
          className="h-[calc(100dvh-4rem)] overflow-y-auto bg-bg lg:hidden"
        >
          <nav
            className="container-page flex flex-col py-4"
            aria-label={t.nav.mobile}
          >
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="border-b border-border py-4 text-2xl tracking-[-0.03em]"
                onClick={(event) =>
                  handleHashLinkClick(event, () => setOpen(false))
                }
              >
                {item.label}
              </a>
            ))}
            <div className="flex items-center gap-3 py-6">
              <LanguageToggle />
              <ThemeToggle />
            </div>
            <CvDownload fullWidth />
          </nav>
        </div>
      ) : null}
    </header>
  );
}
