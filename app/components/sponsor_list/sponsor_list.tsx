"use client";

import Image from "next/image";
import { useTranslation } from "../../i18n/language-provider";
import {
  directusAssetUrl,
  type CmsSponsor,
} from "../../lib/directus-types";

export function SponsorList({ sponsors }: { sponsors: CmsSponsor[] }) {
  const { t } = useTranslation();

  return (
    <section
      aria-labelledby="sponsors-title"
      className="isaac-pattern bg-gray-50 px-4 py-16 sm:px-6 sm:py-20"
    >
      <div className="mx-auto max-w-6xl">
        <h2
          id="sponsors-title"
          className="mb-8 text-center text-3xl sm:mb-10 sm:text-4xl"
        >
          {t("home.sponsors")}
        </h2>
        <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4">
          {sponsors.map((sponsor) => (
            <li key={sponsor.id}>
              <a
                href={sponsor.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${sponsor.name}, ${t("common.opensNewTab")}`}
                className="flex h-28 items-center justify-center rounded-xl border border-[#1b1b3a]/10 bg-white p-5 transition hover:-translate-y-1 hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#397778] sm:h-32"
              >
                <Image
                  src={directusAssetUrl(sponsor.logo, {
                    width: 600,
                    quality: 85,
                  })}
                  height={80}
                  width={200}
                  alt={sponsor.name}
                  className="h-full w-full object-contain"
                />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}