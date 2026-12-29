"use client";

import {
  Suspense,
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { usePathname } from "next/navigation";
import { translations, type Language, type TranslationKey } from "./translations";

interface LanguageContextValue {
  language: Language;
  setLanguage: (language: Language) => void;
  t: (key: TranslationKey) => string;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

const languageListeners = new Set<() => void>();

function getSavedLanguage(): Language {
  const savedLanguage = window.localStorage.getItem("team-isaac-language");
  return savedLanguage === "it" || savedLanguage === "en" ? savedLanguage : "it";
}

function subscribeToLanguage(listener: () => void) {
  languageListeners.add(listener);
  window.addEventListener("storage", listener);

  return () => {
    languageListeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
}

function getServerLanguage(): Language {
  return "it";
}

function DocumentTitleUpdater({ language }: { language: Language }) {
  const pathname = usePathname();

  useEffect(() => {
    if (/^\/events\/[^/]+\/?$/.test(pathname)) {
      return;
    }

    const titleKey: TranslationKey =
      pathname === "/about"
        ? "page.title.about"
        : pathname === "/projects"
          ? "page.title.projects"
          : pathname === "/events"
            ? "page.title.events"
            : pathname === "/contact"
              ? "page.title.contact"
              : "page.title.home";
    document.title = translations[language][titleKey];
  }, [language, pathname]);

  return null;
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const language = useSyncExternalStore(
    subscribeToLanguage,
    getSavedLanguage,
    getServerLanguage,
  );

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const setLanguage = useCallback((nextLanguage: Language) => {
    window.localStorage.setItem("team-isaac-language", nextLanguage);
    languageListeners.forEach((listener) => listener());
  }, []);

  const value = useMemo(
    () => ({
      language,
      setLanguage,
      t: (key: TranslationKey) => translations[language][key],
    }),
    [language, setLanguage],
  );

  return (
    <LanguageContext.Provider value={value}>
      <Suspense fallback={null}>
        <DocumentTitleUpdater language={language} />
      </Suspense>
      {children}
    </LanguageContext.Provider>
  );
}

export function useTranslation() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useTranslation must be used within a LanguageProvider");
  }
  return context;
}
