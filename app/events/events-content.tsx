"use client";

import Image from "next/image";
import Link from "next/link";
import { Footer } from "../components/footer/footer";
import { MyNavbar } from "../components/hubjumbo/components/navbar/navbar";
import { ScrollReveal } from "../components/shared/ScrollReveal/scroll_reveal";
import { useTranslation } from "../i18n/language-provider";
import { type CmsEvent, directusAssetUrl, getEventSlug } from "../lib/directus-types";
import { EventOrbit } from "./components/event-orbit";
import { EventsJumbo } from "./components/events_jumbo/events_jumbo";
import { EventGallery } from "./components/event_gallery/event_gallery";

export default function EventsContent({ events }: { events: CmsEvent[] }) {
  const { t, language } = useTranslation();
  const eventPhotos = events.flatMap((event) =>
    event.gallery.map((image) => ({
      image: directusAssetUrl(image.directus_files_id, {
        width: 720,
        height: 1080,
        quality: 75,
        fit: "cover",
      }),
      title: event.title,
    })),
  );
  const heroCollage =
    eventPhotos.length > 0
      ? Array.from({ length: 24 }, (_, index) => {
          const photoIndex = Math.floor((index * eventPhotos.length) / 24);
          return eventPhotos[photoIndex];
        })
      : [];

  return (
    <section id="eventi">
      <main className="overflow-hidden bg-[#f6f5f0] text-[#1b1b3a]">
      <EventsJumbo heroCollage={heroCollage} />
       <EventGallery events={events} />
      </main>
      <Footer />
    </section>
  );
}
