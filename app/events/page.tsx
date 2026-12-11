import type { Metadata } from "next";
import EventsContent from "./events-content";
import { getEvents } from "../lib/directus";

export const metadata: Metadata = {
  title: "Eventi | Team ISAAC",
  description:
    "Scopri gli eventi, le fiere e gli incontri a cui ha partecipato il Team ISAAC.",
};

export default async function EventsPage() {
  const events = await getEvents();
  return <EventsContent events={events} />;
}
