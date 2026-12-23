import {HubJumbo} from "./components";
import { Divisions } from "./components/divisions/divisions";
import { EventsSection } from "./components/events_section/events";
import { Footer } from "./components/footer/footer";
import { RecruitmentBanner } from "./components/recruitment_banner/recruitment_banner";
import { Robots } from "./components/robots/robots";
import { SponsorList } from "./components/sponsor_list/sponsor_list";
import { ScrollReveal } from "./components/shared/ScrollReveal/scroll_reveal";
import {
  getEvents,
  getProjects,
  getSponsors,
} from "./lib/directus";
import { directusAssetUrl } from "./lib/directus-types";
import { FollowTeam } from "./components/shared/FollowTeam/follow_team";

export default async function Home() {
  const [projects, events, sponsors] = await Promise.all([
    getProjects(),
    getEvents(),
    getSponsors(),
  ]);
  const mk2 = projects.find((project) => /mk2/i.test(project.title));

  if (!mk2) {
    throw new Error("Directus did not return the RESE.Q MK2 project");
  }

  const mk2Cover = mk2.gallery[0]?.directus_files_id;

  return (
    <>
      {mk2.recruitment_banner_enabled === true && <RecruitmentBanner />}
      <HubJumbo
        backgroundVideo={mk2.video ? directusAssetUrl(mk2.video) : undefined}
        backgroundPoster={
          mk2Cover
            ? directusAssetUrl(mk2Cover, {
                width: 1920,
                height: 1080,
                quality: 80,
                fit: "cover",
              })
            : undefined
        }
      />
      <ScrollReveal>
        <Robots projects={projects} />
      </ScrollReveal>
      <ScrollReveal direction="right">
        <Divisions />
      </ScrollReveal>
      <ScrollReveal direction="left">
        <EventsSection events={events} />
      </ScrollReveal>
      <ScrollReveal direction="zoom">
        <SponsorList sponsors={sponsors} />
      </ScrollReveal>
      <FollowTeam />
      <Footer />
    </>
  );
}
