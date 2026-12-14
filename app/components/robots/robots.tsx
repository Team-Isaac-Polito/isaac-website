"use client";

import Image from "next/image";
import Link from "next/link";
import { ScrollReveal } from "../shared/ScrollReveal/scroll_reveal";
import { useTranslation } from "../../i18n/language-provider";
import {
  directusAssetUrl,
  type CmsProject,
} from "../../lib/directus-types";

export function Robots({ projects }: { projects: CmsProject[] }) {
  const { t } = useTranslation();
  const robots = projects.map((project) => {
    const generation = /mk1/i.test(project.title)
      ? "mk1"
      : /mk2/i.test(project.title)
        ? "mk2"
        : null;
    const cover = project.gallery[0]?.directus_files_id;

    return {
      id: project.id,
      name: project.title.toUpperCase(),
      image: cover
        ? directusAssetUrl(cover, {
            width: 1200,
            height: 900,
            quality: 80,
            fit: "cover",
          })
        : null,
      href: generation ? `/projects#${generation}` : "/projects",
    };
  });

  return (
    <section
      id="robot"
      aria-labelledby="robots-title"
      className="isaac-pattern scroll-mt-8 bg-white px-4 py-16 text-gray-900 sm:px-6 sm:py-24"
    >
      <div className="mx-auto max-w-6xl">
        <h2
          id="robots-title"
          className="text-center text-4xl tracking-tight sm:text-5xl"
        >
          {t("home.robots.title")}
        </h2>
        <p className="mx-auto mt-3 max-w-4xl text-center text-lg leading-relaxed text-gray-700 sm:mt-7 sm:text-lg">
          {t("home.robots.description")}
        </p>

        <div className="mt-10 grid w-full grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
          {robots.map((robot) => (
            <ScrollReveal
              key={robot.id}
              className="w-full"
              direction="up"
            >
              <Link
                href={robot.href}
                aria-label={`${robot.name} · ${t("projects.discover")}`}
                className="group relative block aspect-[4/3] w-full overflow-hidden rounded-2xl bg-slate-900 shadow-lg transition duration-500 hover:-translate-y-2 hover:shadow-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#397778]"
              >
                {robot.image && (
                  <Image
                    src={robot.image}
                    alt=""
                    fill
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                )}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-black/30 transition-colors duration-300 group-hover:bg-black/40"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/60 to-transparent"
                />
                <span className="absolute right-5 top-5 flex h-12 w-12 items-center justify-center rounded-xl bg-[#569698] text-white shadow-md transition-colors group-hover:bg-[#397778] sm:h-[54px] sm:w-[54px]">
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    fill="none"
                    className="h-6 w-6"
                  >
                    <path
                      d="M5 12h14m-6-6 6 6-6 6"
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                    />
                  </svg>
                </span>
                <span className="absolute bottom-5 left-5 text-2xl font-bold text-white drop-shadow sm:bottom-7 sm:left-7 sm:text-3xl">
                  {robot.name}
                </span>
              </Link>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
