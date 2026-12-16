"use client"
import { ScrollReveal } from "@/app/components/shared/ScrollReveal/scroll_reveal";
import { useTranslation } from "@/app/i18n/language-provider";
import { RobotDisciplines } from "./components/robot_disciplines/robot_disciplines";

export function ArchitectureSection() {
    const { t } = useTranslation();

    return (
        <section
            id="architettura"
            className="project-grid-pattern scroll-mt-8 bg-white px-5 py-20 sm:px-8 sm:py-24 lg:px-16 lg:py-28"
        >
            <div className="mx-auto max-w-7xl">
                <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-end lg:gap-16">
                    <ScrollReveal direction="left">
                        <p className="mb-5 text-sm font-bold uppercase tracking-[0.18em] text-[#478d8d]">
                            {t("projects.systemKicker")}
                        </p>
                        <h2 className="max-w-xl text-4xl font-extrabold leading-tight sm:text-6xl">
                            {t("projects.systemTitle")}
                        </h2>
                    </ScrollReveal>
                    <ScrollReveal direction="right" delayMs={100}>
                        <p className="max-w-xl border-l-2 border-[#478d8d] pl-6 text-lg leading-relaxed text-[#4f4f60] sm:pl-8 sm:text-xl">
                            {t("projects.systemText2")}
                        </p>
                    </ScrollReveal>
                </div>

                <div className="mt-10 grid gap-3 sm:mt-14 sm:grid-cols-3 sm:gap-4">
                    <RobotDisciplines />
                </div>
            </div>
        </section>
    )
}