import { CmsEvent } from "@/app/lib/directus-types";
import { EventsGalleryJumbo } from "./components/events_gallery_jumbo/events_gallery_jumbo";
import { EventsCards } from "./components/events_cards/events_cards";

export function EventGallery({ events }: { events: CmsEvent[] }) {

    return (
        <section
            id="eventi-galleria"
            aria-labelledby="eventi-title"
            className="isaac-pattern scroll-mt-8 px-5 py-20 sm:px-10 sm:py-28 lg:px-16"
        >
            <div className="mx-auto max-w-7xl">
                <EventsGalleryJumbo />
                <div className="space-y-8 sm:space-y-12">
                    <EventsCards events={events} />
                </div>
            </div>
        </section>
    )
}