import {HubJumbo} from "./components";
import { Divisions } from "./components/divisions/divisions";
import { EventsSection } from "./components/events_section/events";
import { Footer } from "./components/footer/footer";
import { Robots } from "./components/robots/robots";
import { SponsorList } from "./components/sponsor_list/sponsor_list";
import { ScrollReveal } from "./components/shared/ScrollReveal/scroll_reveal";

export default function Home() {
  return (
    <>
      <HubJumbo />
      <ScrollReveal>
        <Robots />
      </ScrollReveal>
      <ScrollReveal direction="right">
        <Divisions />
      </ScrollReveal>
      <ScrollReveal direction="left">
        <EventsSection />
      </ScrollReveal>
      <ScrollReveal direction="zoom">
        <SponsorList />
      </ScrollReveal>
      <Footer />
    </>
  );
}
