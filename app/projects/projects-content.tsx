"use client";

import { Footer } from "../components/footer/footer";
import { MyNavbar } from "../components/hubjumbo/components/navbar/navbar";
import { ScrollReveal } from "../components/shared/ScrollReveal/scroll_reveal";
import { ProjectReel } from "./project-reel";
import { useTranslation } from "../i18n/language-provider";
import {
  directusAssetUrl,
  type CmsProject,
} from "../lib/directus-types";
import { FollowTeam } from "../components/shared/FollowTeam/follow_team";
import { projectCover, requiredProject,  } from "./function";
import { ProjectsHumbo, EvolutionProjectSectionHumbo, ArchitectureSection, ScrollRevealRobotCard } from "./components/";

export interface DisciplineProps {
  number: string;
  label: string;
}

export default function ProjectsContent({
  projects,
}: {
  projects: CmsProject[];
}) {
  const { t, language } = useTranslation();
  const mk1 = requiredProject(projects, "mk1");
  const mk2 = requiredProject(projects, "mk2");
  const specifications = language === "it" ? mk1.specs_ita : mk1.specs_eng;

  if (!specifications?.length) {
    throw new Error(`Directus project "${mk1.title}" has no specifications`);
  }

  return (
    <>
      <main className="projects-page overflow-hidden bg-[#f6f5f0] text-[#1b1b3a]">
        <section
          id="robot"
          className="project-hero relative isolate flex min-h-[min(48rem,100svh)] flex-col justify-between overflow-hidden bg-[#1b1b3a] px-5 pb-7 pt-24 text-white sm:px-8 sm:pb-9 lg:px-16"
        >
          <ProjectReel
            videoUrl={mk2.video ? directusAssetUrl(mk2.video) : null}
            poster={projectCover(mk2, 1920, 1080)}
          />
          <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-r from-[#10102a]/80 via-[#1b1b3a]/55 to-[#10102a]/45" />
          <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-[#10102a]/45 via-transparent to-[#10102a]/75" />
          <div
            aria-hidden="true"
            className="project-grid-overlay pointer-events-none absolute inset-0 -z-10"
          />
          <div
            aria-hidden="true"
            className="hero-media-fade pointer-events-none absolute inset-x-0 bottom-0 z-0"
          />
          <div className="absolute inset-x-0 top-0 z-30">
            <MyNavbar />
          </div>
          <ProjectsHumbo mk={mk2} />
        </section>
        <ArchitectureSection />
        <section className="project-grid-pattern bg-white px-5 py-20 sm:px-8 sm:py-24 lg:px-16 lg:py-28">
          <div className="mx-auto max-w-7xl">
            <EvolutionProjectSectionHumbo />
            <div className="grid gap-10 md:grid-cols-2 md:gap-6">
              <ScrollRevealRobotCard mk={mk1} />
              <ScrollRevealRobotCard mk={mk2} />
            </div>
          </div>
        </section>
        <FollowTeam />
      </main>
      <Footer />
    </>
  );
}