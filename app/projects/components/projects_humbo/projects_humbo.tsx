"use client"

import { IsaacButton } from "@/app/components/shared/IsaacButton/isaac_button";
import { useTranslation } from "@/app/i18n/language-provider";
import { FaArrowDown } from "react-icons/fa6";
import Image from "next/image";
import { projectCover } from "../../function";
import { CmsProject } from "@/app/lib/directus-types";

export function ProjectsHumbo({mk}: {mk: CmsProject}) {
      const {t} = useTranslation();
    
    return (
        <div className="project-hero-copy relative z-10 mx-auto grid w-full max-w-7xl flex-1 items-center gap-10 pb-12 pt-16 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
            <div className="project-hero-copy-text flex flex-col items-start">
                <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-white/85 sm:text-sm">
                    <span aria-hidden="true" className="h-px w-8 bg-[#70b3b0]" />
                    {t("projects.kicker")}
                </p>
                <h1 className="project-hero-title mt-5 text-[clamp(4rem,12vw,9.5rem)] font-extrabold leading-[0.82]">
                    RESE<span className="text-[#70b3b0]">.Q</span>
                </h1>
                <p className="my-7 max-w-xl text-lg leading-relaxed text-white/90 sm:text-xl">
                    {t("projects.intro")}
                </p>
                <IsaacButton
                    text={t("projects.discover")}
                    href="#architettura"
                    icon={<FaArrowDown />}
                    className="isaac-cta--projects"
                />
            </div>
            <figure className="project-hero-visual relative mx-auto w-full max-w-xl lg:ml-auto">
                <div
                    aria-hidden="true"
                    className="project-hero-frame absolute -inset-3 border border-white/35 sm:-inset-4"
                />
                <div className="project-hero-image relative aspect-[4/3] overflow-hidden bg-[#1b1b3a]">
                    <Image
                        src={projectCover(mk, 1200, 900)}
                        alt={mk.title}
                        fill
                        loading="eager"
                        sizes="(min-width: 1024px) 40vw, (min-width: 640px) 75vw, 90vw"
                        className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#10102a]/85 via-transparent to-transparent" />
                    <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-4 sm:p-6">
                        <span className="text-xs font-bold uppercase tracking-[0.16em] text-white/75">
                            {t("projects.secondPrototype")}
                        </span>
                        <span className="text-xl font-extrabold text-white sm:text-2xl">
                            {mk.title.toUpperCase()}
                        </span>
                    </figcaption>
                </div>
                <span
                    aria-hidden="true"
                    className="project-hero-index absolute -bottom-8 -left-2 font-mono text-xs tracking-[0.22em] text-white/65 sm:-left-8"
                >
                    TEAM ISAAC / 02
                </span>
            </figure>
        </div>
    )
}