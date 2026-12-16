"use client"
import { ScrollReveal } from "@/app/components/shared/ScrollReveal/scroll_reveal";
import { useTranslation } from "@/app/i18n/language-provider";
import { DisciplineProps } from "@/app/projects/projects-content";

export function RobotDisciplines() {
    const { t } = useTranslation();
    const disciplines: DisciplineProps[] = [
        { number: "01", label: t("projects.discipline.mechanics") },
        { number: "02", label: t("projects.discipline.electronics") },
        { number: "03", label: t("projects.discipline.software") },
    ];
    return (
        <>
            {
                disciplines.map((discipline, index) => (
                    <ScrollReveal
                        key={discipline.label}
                        direction="up"
                        delayMs={index * 90}
                    >
                        <div className="project-discipline-card flex min-h-24 items-center justify-between border border-[#1b1b3a]/15 bg-white/70 px-5 py-5 sm:px-6">
                            <span className="font-mono text-sm text-[#478d8d]">
                                {discipline.number}
                            </span>
                            <h3 className="text-xl font-extrabold sm:text-2xl">
                                {discipline.label}
                            </h3>
                            <span
                                aria-hidden="true"
                                className="h-2 w-2 rounded-full bg-[#70b3b0]"
                            />
                        </div>
                    </ScrollReveal>
                ))
            }
        </>
    )
}