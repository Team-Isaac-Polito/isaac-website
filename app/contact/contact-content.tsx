"use client";

import Script from "next/script";
import { Footer } from "../components/footer/footer";
import { MyNavbar } from "../components/hubjumbo/components/navbar/navbar";
import { useTranslation } from "../i18n/language-provider";

declare global {
  interface Window {
    Tally: {
      loadEmbeds: () => void;
    };
  }
}

export function ContactContent() {
  const { t } = useTranslation();

  return (
    <>
      <MyNavbar />
      <main className="flex-1 bg-[#f6f5f0] text-[#1b1b3a]">
        <section
          aria-labelledby="contact-title"
          className="px-5 pb-12 pt-10 sm:px-8 sm:pb-16 sm:pt-14"
        >
          <div className="mx-auto max-w-3xl">
            <header className="mb-5 text-center sm:mb-7">
              <h1
                id="contact-title"
                className="text-4xl font-bold tracking-tight sm:text-5xl"
              >
                {t("contact.title")}
              </h1>
              <p className="mx-auto mt-3 max-w-xl text-base leading-relaxed text-[#4f4f60] sm:text-lg">
                {t("contact.intro")}
              </p>
            </header>

            <iframe
              data-tally-src="https://tally.so/embed/3xQyky?alignLeft=1&hideTitle=1&transparentBackground=1&dynamicHeight=1"
              loading="lazy"
              width="100%"
              height="600"
              frameBorder={0}
              marginHeight={0}
              marginWidth={0}
              title={t("contact.formTitle")}
              className="block w-full"
            />
            <Script
              src="https://tally.so/widgets/embed.js"
              onReady={() => window.Tally.loadEmbeds()}
            />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
