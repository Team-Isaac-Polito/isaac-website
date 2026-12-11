"use client";

import Image from "next/image";
import { Footer } from "../components/footer/footer";
import { MyNavbar } from "../components/hubjumbo/components/navbar/navbar";
import { Socials } from "../components/hubjumbo/components/socials/socials";
import { ScrollReveal } from "../components/shared/ScrollReveal/scroll_reveal";
import { ProjectReel } from "./project-reel";
import { IsaacButton } from "../components/shared/IsaacButton/isaac_button";
import { FaArrowDown, FaGithub } from "react-icons/fa";
import { useTranslation } from "../i18n/language-provider";
import {
  directusAssetUrl,
  type CmsProject,
} from "../lib/directus-types";

function requiredProject(projects: CmsProject[], generation: "mk1" | "mk2") {
  const project = projects.find((item) =>
    item.title.toLowerCase().includes(generation),
  );
  if (!project) {
    throw new Error(
      `Directus did not return the RESE.Q ${generation.toUpperCase()} project`,
    );
  }
  return project;
}

function projectCover(project: CmsProject) {
  const assetId = project.gallery[0]?.directus_files_id;
  if (!assetId) {
    throw new Error(`Directus project "${project.title}" has no gallery cover`);
  }
  return directusAssetUrl(assetId, { width: 1600, quality: 85 });
}

function projectDescription(project: CmsProject, language: string) {
  const primary =
    language === "it" ? project.description_ita : project.description_eng;
  const secondary =
    language === "it" ? project.description_eng : project.description_ita;
  return primary || secondary || "";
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
          className="project-hero relative isolate flex min-h-[min(48rem,100svh)] flex-col items-center justify-between overflow-hidden bg-[#1b1b3a] px-5 pb-7 pt-24 text-white sm:px-8 sm:pb-9 lg:px-16"
        >
          <ProjectReel
            videoUrl={mk2.video ? directusAssetUrl(mk2.video) : null}
            poster={projectCover(mk2)}
          />
          <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-[#10102a]/55 via-[#1b1b3a]/50 to-[#10102a]/80" />
          <div
            aria-hidden="true"
            className="project-grid-overlay pointer-events-none absolute inset-0 -z-10"
          />
          <div className="absolute inset-x-0 top-0 z-30">
            <MyNavbar />
          </div>

          <div className="project-hero-copy relative z-10 mx-auto flex w-full max-w-5xl flex-1 flex-col items-center justify-center pb-12 pt-16 text-center">
            <p className="project-hero-kicker flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-white/85 sm:text-sm">
              <span aria-hidden="true" className="h-px w-8 bg-[#478d8d]" />
              {t("projects.kicker")}
              <span aria-hidden="true" className="h-px w-8 bg-[#478d8d]" />
            </p>
            <h1 className="project-hero-title mt-6 text-[clamp(4.5rem,15vw,12rem)] font-extrabold leading-[0.82] tracking-[-0.08em]">
              RESE<span className="text-[#70b3b0]">.Q</span>
            </h1>
            <div className="my-7 max-w-2xl">
              <p className="text-lg leading-relaxed text-white/90 sm:text-xl">
                {t("projects.intro")}
              </p>
            </div>
            <IsaacButton
              text={t("projects.discover")}
              href="#architettura"
              icon={<FaArrowDown />}
              className="isaac-cta--projects"
            />
          </div>
        </section>

        <section
          id="architettura"
          className="project-grid-pattern scroll-mt-8 bg-white px-5 py-20 sm:px-8 sm:py-24 lg:px-16 lg:py-28"
        >
          <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
            <ScrollReveal direction="left">
              <p className="mb-5 text-sm font-bold uppercase tracking-[0.18em] text-[#478d8d]">
                {t("projects.systemKicker")}
              </p>
              <h2 className="max-w-xl text-4xl font-extrabold leading-tight sm:text-6xl">
                {t("projects.systemTitle")}
              </h2>
            </ScrollReveal>
            <ScrollReveal direction="right" delayMs={100}>
              <div className="border-l-2 border-[#478d8d] pl-6 sm:pl-8">
                <p className="text-xl leading-relaxed text-[#4f4f60] sm:text-2xl">
                  {projectDescription(mk2, language)}
                </p>
                <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#676778]">
                  {t("projects.systemText2")}
                </p>
              </div>
            </ScrollReveal>
          </div>
        </section>
        <section className="project-grid-pattern px-5 py-20 sm:px-8 sm:py-24 lg:px-16 lg:py-28">
          <div className="mx-auto max-w-7xl">
            <ScrollReveal>
              <div className="mb-12 max-w-3xl sm:mb-16">
                <p className="mb-4 text-sm font-bold uppercase tracking-[0.18em] text-[#478d8d]">
                  {t("projects.anatomy")}
                </p>
                <h2 className="text-4xl font-extrabold leading-tight sm:text-6xl">
                  {t("projects.anatomyTitle")}
                </h2>
                <p className="mt-5 max-w-2xl text-lg leading-relaxed text-[#676778]">
                  {t("projects.anatomyText")}
                </p>
              </div>
            </ScrollReveal>

            <div className="border-t-2 border-[#1b1b3a]">
              {specifications.map((system, index) => (
                <ScrollReveal key={system.category} direction="up">
                  <section className="grid gap-6 border-b border-[#1b1b3a]/20 py-8 md:grid-cols-[0.8fr_1.2fr] md:gap-12 md:py-10">
                    <div className="grid grid-cols-[3rem_1fr] gap-3">
                      <span className="pt-1 font-mono text-sm text-[#478d8d]">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <div>
                        <h3 className="text-3xl font-extrabold">
                          {system.category}
                        </h3>
                        {system.title && (
                          <p className="mt-2 text-sm text-[#676778]">
                            {system.title}
                          </p>
                        )}
                      </div>
                    </div>
                    <dl className="divide-y divide-[#1b1b3a]/10">
                      {system.items.map((item) => (
                        <div
                          key={item.label}
                          className="grid grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] gap-3 py-3 text-sm sm:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] sm:gap-4 sm:text-base"
                        >
                          <dt className="text-[#676778]">{item.label}</dt>
                          <dd className="font-semibold text-[#1b1b3a]">
                            {item.value}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </section>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        <section className="project-grid-pattern bg-white px-5 py-20 sm:px-8 sm:py-24 lg:px-16 lg:py-28">
          <div className="mx-auto max-w-7xl">
            <ScrollReveal>
              <div className="mb-12 flex flex-col gap-5 sm:mb-16 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="mb-4 text-sm font-bold uppercase tracking-[0.18em] text-[#478d8d]">
                    {t("projects.evolution")}
                  </p>
                  <h2 className="text-4xl font-extrabold leading-tight sm:text-6xl">
                    {t("projects.evolutionTitle")}
                  </h2>
                </div>
                <p className="max-w-md text-base leading-relaxed text-[#4f4f60]">
                  {t("projects.evolutionText")}
                </p>
              </div>
            </ScrollReveal>

            <div className="grid gap-10 md:grid-cols-2 md:gap-6">
              <ScrollReveal direction="left">
                <article id="mk1" className="group scroll-mt-24">
                  <div className="project-photo relative aspect-4/3 overflow-hidden bg-[#f6f5f0]">
                    <Image
                      src={projectCover(mk1)}
                      alt={mk1.title}
                      fill
                      sizes="(min-width: 768px) 48vw, 100vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                    />
                    <span className="absolute left-4 top-4 bg-[#f6f5f0] px-3 py-1.5 text-xs font-bold uppercase tracking-[0.14em]">
                      {t("projects.firstPrototype")}
                    </span>
                  </div>
                  <div className="mt-5 flex items-baseline justify-between gap-4 border-b border-[#1b1b3a]/25 pb-4">
                    <h3 className="text-3xl font-extrabold">
                      {mk1.title.toUpperCase()}
                    </h3>
                    <span className="text-sm font-semibold text-[#4f4f60]">{t("projects.base")}</span>
                  </div>
                  <p className="mt-4 max-w-xl leading-relaxed text-[#4f4f60]">
                    {projectDescription(mk1, language)}
                  </p>
                </article>
              </ScrollReveal>

              <ScrollReveal direction="right" delayMs={120}>
                <article id="mk2" className="group scroll-mt-24 md:mt-16">
                  <div className="project-photo relative aspect-4/3 overflow-hidden bg-[#f6f5f0]">
                    <Image
                      src={projectCover(mk2)}
                      alt={mk2.title}
                      fill
                      sizes="(min-width: 768px) 48vw, 100vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                    />
                    <span className="absolute left-4 top-4 bg-[#478d8d] px-3 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-white">
                      {t("projects.secondPrototype")}
                    </span>
                  </div>
                  <div className="mt-5 flex items-baseline justify-between gap-4 border-b border-[#1b1b3a]/25 pb-4">
                    <h3 className="text-3xl font-extrabold">
                      {mk2.title.toUpperCase()}
                    </h3>
                    <span className="text-sm font-semibold text-[#4f4f60]">{t("projects.nextIteration")}</span>
                  </div>
                  <p className="mt-4 max-w-xl leading-relaxed text-[#4f4f60]">
                    {projectDescription(mk2, language)}
                  </p>
                </article>
              </ScrollReveal>
            </div>
          </div>
        </section>

        <section className="project-grid-pattern project-grid-pattern--dark bg-[#1b1b3a] px-5 py-16 text-center text-white sm:px-8 sm:py-20">
          <ScrollReveal className="flex flex-col justify-center items-center">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-white/85">
              {t("projects.lab")}
            </p>
            <h2 className="mx-auto mt-4 max-w-3xl text-3xl font-extrabold sm:text-5xl">
              {t("projects.nextTest")}
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-white/65">
              {t("projects.follow")}
            </p>
            <div className="mt-5">
              <Socials />
            </div>
            <IsaacButton
              text={t("projects.github")}
              href="https://github.com/Team-Isaac-Polito"
              target="_blank"
              rel="noopener noreferrer"
              icon={<FaGithub size={20} />}
              className="isaac-cta--light"
            />
          </ScrollReveal>
        </section>
      </main>
      <Footer />
    </>
  );
}