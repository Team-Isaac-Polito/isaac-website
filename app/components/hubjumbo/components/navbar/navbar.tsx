"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { useTranslation } from "../../../../i18n/language-provider";
import type { Language } from "../../../../i18n/translations";
import { navRoutes } from "./routes";

export function MyNavbar({ darkText = false }: { darkText?: boolean }) {
  const pathname = usePathname();
  const { language, setLanguage, t } = useTranslation();
  const [menuOpen, setMenuOpen] = useState(false);
  const headerClass = darkText
    ? "border-[#1b1b3a]/15 bg-white text-[#1b1b3a]"
    : "border-[#549697]/60 bg-[#11172d]/95 text-white";

  function languageSelector() {
    return (
      <div
        role="group"
        aria-label={t("nav.language")}
        className="flex items-center justify-center gap-3 text-base lg:text-lg"
      >
        {(["it", "en"] as const).map((option: Language) => (
          <button
            key={option}
            type="button"
            lang={option}
            aria-pressed={language === option}
            onClick={() => setLanguage(option)}
            className={`font-semibold ${
              language === option
                ? darkText
                  ? "text-[#397778] underline underline-offset-4"
                  : "text-yellow-isaac underline underline-offset-4"
                : darkText
                  ? "text-[#1b1b3a]"
                  : "text-white"
            }`}
          >
            {option === "it" ? "ITA" : "ENG"}
          </button>
        ))}
      </div>
    );
  }

  return (
    <header
      className={`relative z-20 grid h-16 w-full grid-cols-[auto_1fr_auto] items-center gap-2 border-b px-4 font-display shadow-[0_8px_28px_rgba(3,8,22,0.35)] backdrop-blur-xl lg:h-20 lg:px-6 ${headerClass}`}
    >
      <Link
        href="/"
        aria-label="Team ISAAC"
        className="flex min-w-max items-center gap-2 justify-self-start"
        onClick={() => setMenuOpen(false)}
      >
        <span
          className={`flex h-12 w-12 items-center justify-center lg:h-14 lg:w-14 ${
            darkText ? "rounded bg-[#1b1b3a] p-1" : ""
          }`}
        >
          <Image
            src="/favicon.svg"
            className="h-full w-full object-contain"
            alt=""
            width={73}
            height={101}
            priority
          />
        </span>
        <span className="text-lg tracking-[0.08em] lg:text-2xl">
          TEAM ISAAC
        </span>
      </Link>
      <nav className="col-start-2 hidden w-full items-center uppercase lg:block">
        <ul className="grid w-full grid-cols-4">
          {navRoutes.map((route) => {
            const isActive =
              pathname === route.path ||
              (route.path !== "/" && pathname.startsWith(`${route.path}/`));
            return (
              <li key={route.id} className="mx-auto flex items-center">
                <Link
                  href={route.path}
                  aria-current={isActive ? "page" : undefined}
                  className={`mx-auto inline-flex min-h-11 items-center justify-center rounded-full px-3 text-lg transition-colors hover:bg-white/10 lg:text-xl xl:text-2xl ${
                    isActive
                      ? darkText
                        ? "text-[#397778] underline underline-offset-8"
                        : "text-yellow-isaac underline underline-offset-8"
                      : ""
                  }`}
                >
                  {t(route.title)}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
      <div className="hidden w-fit justify-self-end lg:flex">
        {languageSelector()}
      </div>
      <div className="col-start-3 w-fit justify-self-end lg:hidden">
        <button
          type="button"
          aria-label={t(menuOpen ? "nav.closeMenu" : "nav.openMenu")}
          aria-expanded={menuOpen}
          aria-controls="mobile-primary-navigation"
          onClick={() => setMenuOpen((isOpen) => !isOpen)}
          className={`flex h-11 w-11 items-center justify-center rounded-lg border border-white/25 bg-white/5 transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow-isaac ${
            menuOpen ? "text-yellow-isaac" : ""
          }`}
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            className={`h-7 w-7 transition-transform duration-300 ${
              menuOpen ? "rotate-90" : ""
            }`}
          >
            {menuOpen ? (
              <path
                d="m6 6 12 12M18 6 6 18"
                stroke="currentColor"
                strokeLinecap="round"
                strokeWidth="2"
              />
            ) : (
              <path
                d="M4 7h16M4 12h16M4 17h16"
                stroke="currentColor"
                strokeLinecap="round"
                strokeWidth="2"
              />
            )}
          </svg>
        </button>
      </div>
      <nav
        id="mobile-primary-navigation"
        aria-label={t("nav.primary")}
        aria-hidden={!menuOpen}
        inert={!menuOpen}
        className={`isaac-pattern ${
          darkText ? "" : "isaac-pattern-dark"
        } absolute inset-x-0 top-full border-t-2 px-5 shadow-[0_18px_40px_rgba(0,0,0,0.45)] backdrop-blur-xl transition-[opacity,transform,visibility] duration-300 ease-out lg:hidden ${
          darkText
            ? "border-[#397778] bg-white text-[#1b1b3a]"
            : "border-[#549697] bg-[#10162e]/95 text-white"
        } ${
          menuOpen
            ? "visible translate-y-0 opacity-100"
            : "pointer-events-none invisible -translate-y-3 opacity-0"
        }`}
      >
        <span
          aria-hidden="true"
          className="absolute left-0 top-0 h-px w-full bg-gradient-to-r from-transparent via-yellow-isaac to-transparent"
        />
        <ul className="mx-auto flex max-w-lg flex-col gap-2 py-5 font-display text-2xl uppercase">
          {navRoutes.map((route) => {
            const isActive =
              pathname === route.path ||
              (route.path !== "/" && pathname.startsWith(`${route.path}/`));
            return (
              <li key={route.id} className="w-full">
                <Link
                  href={route.path}
                  aria-current={isActive ? "page" : undefined}
                  onClick={() => setMenuOpen(false)}
                  className={`block border-l-2 px-4 py-3 transition-colors duration-200 hover:border-[#549697] hover:bg-black/5 ${
                    isActive
                      ? darkText
                        ? "border-[#397778] text-[#397778]"
                        : "border-yellow-isaac text-yellow-isaac"
                      : "border-transparent"
                  }`}
                >
                  {t(route.title)}
                </Link>
              </li>
            );
          })}
        </ul>
        <div className="mx-auto max-w-lg border-t border-current/20 pb-5 pt-4">
          {languageSelector()}
        </div>
      </nav>
    </header>
  );
}
