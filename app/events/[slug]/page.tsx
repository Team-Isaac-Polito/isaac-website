import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { getEvents } from "../../lib/directus";
import {
  getEventBaseSlug,
  getEventSlug,
} from "../../lib/directus-types";
import EventContent from "./event-content";

function findEvent(events: Awaited<ReturnType<typeof getEvents>>, slug: string) {
  return (
    events.find((event) => getEventSlug(event) === slug) ??
    events.find((event) => getEventBaseSlug(event) === slug)
  );
}

export async function generateMetadata({
  params,
}: PageProps<"/events/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const events = await getEvents();
  const event = findEvent(events, slug);

  if (!event) return {};

  const description = event.description_ita || event.description_eng || "";
  return {
    title: `${event.title} | Team ISAAC`,
    description,
  };
}

async function EventPageContent({
  params,
}: Pick<PageProps<"/events/[slug]">, "params">) {
  const { slug } = await params;
  const events = await getEvents();
  const event = findEvent(events, slug);

  if (!event) notFound();

  return <EventContent event={event} />;
}

export default function EventPage({
  params,
}: PageProps<"/events/[slug]">) {
  return (
    <Suspense
      fallback={<main className="min-h-screen bg-[#f6f5f0]" aria-busy="true" />}
    >
      <EventPageContent params={params} />
    </Suspense>
  );
}
