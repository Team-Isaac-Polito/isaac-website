import { ScrollReveal } from "@/app/components/shared/ScrollReveal/scroll_reveal";
import { useTranslation } from "@/app/i18n/language-provider";
import { CmsEvent, directusAssetUrl, getEventSlug } from "@/app/lib/directus-types";
import Link from "next/link";
import Image from "next/image"

export function EventsCards({ events }: { events: CmsEvent[] }) {
    const { t, language } = useTranslation();
    return (
        <>
            {events.map((event, index) => {
                const photos = event.gallery.slice(0, 3);
                const description =
                    language === "it"
                        ? event.description_ita || event.description_eng
                        : event.description_eng || event.description_ita;

                return (
                    <ScrollReveal
                        key={event.id}
                        direction={index % 2 === 0 ? "left" : "right"}
                        delayMs={(index % 4) * 90}
                    >
                        <article className="grid overflow-hidden rounded-3xl border border-[#1b1b3a]/10 bg-white shadow-sm transition duration-500 hover:-translate-y-2 hover:shadow-2xl lg:grid-cols-2">
                            <div
                                className={`grid min-h-72 grid-cols-2 grid-rows-2 gap-2 bg-[#1b1b3a]/5 p-2 sm:min-h-[28rem] sm:gap-3 sm:p-3 ${index % 2 === 1 ? "lg:order-2" : ""
                                    }`}
                            >
                                {photos.map((photo, photoIndex) => (
                                    <div
                                        key={photo.id}
                                        className={`relative overflow-hidden rounded-2xl bg-[#1b1b3a]/10 ${photoIndex === 0 || photos.length === 2
                                            ? "row-span-2"
                                            : ""
                                            } ${photos.length === 1 ? "col-span-2" : ""}`}
                                    >
                                        <Image
                                            src={directusAssetUrl(
                                                photo.directus_files_id,
                                                {
                                                    width: 1000,
                                                    height: 750,
                                                    quality: 80,
                                                    fit: "cover",
                                                },
                                            )}
                                            alt={`${event.title}, ${t("events.photoAlt")} ${photoIndex + 1}`}
                                            fill
                                            sizes="(min-width: 1024px) 25vw, 100vw"
                                            className="object-cover transition-transform duration-700 hover:scale-105"
                                        />
                                    </div>
                                ))}
                            </div>

                            <div className="flex flex-col justify-center px-6 py-8 sm:px-10 sm:py-12 lg:px-14">
                                <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#478d8d]">
                                    {t("events.kicker")}
                                </p>
                                <h3 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">
                                    {event.title}
                                </h3>
                                <p className="mt-2 text-lg font-semibold text-[#676778]">
                                    {event.date.slice(0, 4)}
                                </p>
                                {description && (
                                    <p className="mt-5 text-base leading-relaxed text-[#4f4f60] sm:text-lg">
                                        {description}
                                    </p>
                                )}
                                <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
                                    <span className="text-sm font-medium text-[#676778]">
                                        {event.gallery.length} {t("events.photoCount")}
                                    </span>
                                    <Link
                                        href={`/events/${getEventSlug(event)}`}
                                        className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#1b1b3a] px-5 py-2.5 font-semibold text-white transition-colors hover:bg-[#397778] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#397778]"
                                    >
                                        {t("events.viewPhotos")}{" "}
                                        <span aria-hidden="true">→</span>
                                    </Link>
                                </div>
                            </div>
                        </article>
                    </ScrollReveal>
                );
            })}
        </>
    )
}