"use client";

import { useTranslation } from "@/app/i18n/language-provider";
import { Socials } from "../../hubjumbo/components";
import { ScrollReveal } from "../ScrollReveal/scroll_reveal";

export function FollowTeam() {
    const { t } = useTranslation();
    
    return (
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
            </ScrollReveal>
        </section>
    )
}