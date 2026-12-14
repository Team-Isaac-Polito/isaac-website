"use client";

import Image from "next/image";
import { IsaacButton } from "../shared/IsaacButton/isaac_button";
import { useTranslation } from "../../i18n/language-provider";
import {
  directusAssetUrl,
  type CmsEvent,
} from "../../lib/directus-types";

export function EventsSection({ events }: { events: CmsEvent[] }) {
  const { t } = useTranslation();
  const eventImages = events
    .flatMap((event) =>
      event.gallery.map((image) => ({
        id: `${event.id}-${image.id}`,
        title: event.title,
        src: directusAssetUrl(image.directus_files_id, {
          width: 900,
          height: 1350,
          quality: 75,
          fit: "cover",
        }),
      })),
    )
    .slice(0, 6);

  return (
    <section
      id="eventi"
      aria-labelledby="events-title"
      className="isaac-pattern relative isolate flex min-h-[38rem] scroll-mt-8 items-center justify-center overflow-hidden bg-white px-4 py-16 text-gray-900 sm:min-h-[44rem] sm:px-6 sm:py-24"
    >
      <div
      id="eventi-galleria"
      aria-label={t("events.photoGalleryAlt")}
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
      >
        {eventImages.map((image, index) => (
          <div
            key={image.id}
            className={`relative flex h-[62%] flex-none overflow-hidden rounded-2xl shadow-lg sm:h-[76%] sm:rounded-3xl w-[46%] md:w-[35%] lg:w-[24%] ${
              index > 0 ? "-ml-[16%] md:-ml-[12%] lg:-ml-[8%]" : ""
            } ${
              [
                "translate-y-2 sm:translate-y-4",
                "-translate-y-3 sm:-translate-y-6",
                "translate-y-3 sm:translate-y-5",
                "-translate-y-2 sm:-translate-y-4",
                 "translate-y-3 sm:translate-y-5",
                "-translate-y-2 sm:-translate-y-4",
              ][index]
            } ${index === 3 ? "hidden md:flex" : ""} ${
              index >= 4 ? "hidden lg:flex" : ""
            }`}
          >
            <Image
              src={image.src}
              alt={`${image.title} · ${t("events.photoGalleryAlt")}`}
              fill
              sizes="(min-width: 1024px) 24vw, (min-width: 768px) 35vw, 46vw"
              className="object-cover"
            />
          </div>
        ))}
      </div>

      <div className="relative z-10 w-full max-w-2xl rounded-3xl bg-white px-6 py-10 text-center shadow-xl sm:px-12 sm:py-12">
        <h2
          id="events-title"
          className="text-4xl tracking-tight sm:text-5xl"
        >
          {t("home.events.title")}
        </h2>
        <p className="mx-auto my-4 max-w-xl text-lg leading-relaxed text-gray-700 sm:text-xl">
          {t("home.events.description")}
        </p>
        <IsaacButton text={t("home.events.cta")} href="/events" />
      </div>
    </section>
  );
}