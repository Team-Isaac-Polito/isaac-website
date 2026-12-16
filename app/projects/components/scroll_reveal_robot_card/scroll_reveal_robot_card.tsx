"use client"
import { ScrollReveal } from "@/app/components/shared/ScrollReveal/scroll_reveal";
import { projectCover, projectDescription } from "../../function";
import Image from "next/image";
import { useTranslation } from "@/app/i18n/language-provider";
import { CmsProject } from "@/app/lib/directus-types";

export function ScrollRevealRobotCard({ mk }: { mk: CmsProject }) {
    const { t,language } = useTranslation();

    return (
        <ScrollReveal direction="right" delayMs={120}>
            <article id={mk.title} className="group scroll-mt-24 md:mt-16">
                <div className="project-photo relative aspect-4/3 overflow-hidden bg-[#f6f5f0]">
                    <Image
                        src={projectCover(mk, 1200, 900)}
                        alt={mk.title}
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
                        {mk.title.toUpperCase()}
                    </h3>
                    <span className="text-sm font-semibold text-[#4f4f60]">{t("projects.nextIteration")}</span>
                </div>
                <p className="mt-4 max-w-xl leading-relaxed text-[#4f4f60]">
                    {projectDescription(mk, language)}
                </p>
            </article>
        </ScrollReveal>
    )
}