"use client";

import Link from "next/link";
import { FaArrowRight } from "react-icons/fa";
import { useTranslation } from "../../i18n/language-provider";

export function RecruitmentBanner() {
  const { t } = useTranslation();

  return (
    <aside
      aria-label={t("recruitment.aria")}
      className="border-b border-white/10 bg-[#1b1b3a] text-white"
    >
      <div className="mx-auto flex min-h-14 max-w-7xl flex-col items-center justify-center gap-2 px-4 py-3 text-center sm:flex-row sm:justify-between sm:px-6">
        <p className="flex items-center gap-2 font-semibold">
          <span
            aria-hidden="true"
            className="h-2 w-2 flex-none rounded-full bg-[#f5c64b] motion-safe:animate-pulse"
          />
          {t("recruitment.message")}
        </p>
        <Link
          href="/contact"
          className="inline-flex items-center gap-2 font-bold uppercase tracking-wider text-[#70b3b0] underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f5c64b]"
        >
          {t("recruitment.cta")}
          <FaArrowRight aria-hidden="true" />
        </Link>
      </div>
    </aside>
  );
}
