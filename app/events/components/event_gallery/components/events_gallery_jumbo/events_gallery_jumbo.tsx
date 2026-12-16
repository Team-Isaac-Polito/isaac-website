"use client"

import { useTranslation } from "@/app/i18n/language-provider";

export function EventsGalleryJumbo() {
    const { t } = useTranslation();
    return (
        <header className="mb-12 max-w-3xl sm:mb-16">
            <p className="mb-4 text-sm font-bold uppercase tracking-[0.22em] text-[#478d8d]">
                {t("events.kicker")}
            </p>
            <h2
                id="eventi-title"
                className="text-4xl font-bold tracking-tight sm:text-6xl"
            >
                {t("events.title")}
            </h2>
        </header>
    )
}