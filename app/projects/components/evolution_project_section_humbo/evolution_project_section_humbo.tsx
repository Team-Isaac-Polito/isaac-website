import { ScrollReveal } from "@/app/components/shared/ScrollReveal/scroll_reveal";
import { useTranslation } from "@/app/i18n/language-provider";

export function EvolutionProjectSectionHumbo() {
    const { t } = useTranslation();

    return (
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
    )
}