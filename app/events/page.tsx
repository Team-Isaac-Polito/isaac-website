import type { Metadata } from "next";
import EventsContent from "./events-content";

export const metadata: Metadata = {
  title: "Eventi | Team ISAAC",
  description:
    "Scopri gli eventi, le fiere e gli incontri a cui ha partecipato il Team ISAAC.",
};

export default function EventsPage() {
  return <EventsContent />;
}
