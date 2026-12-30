import "server-only";
import { cacheLife } from "next/cache";
import { DIRECTUS_URL } from "./directus-constants";
import type {
  CmsEvent,
  CmsHistory,
  CmsMember,
  CmsProject,
  CmsSponsor,
} from "./directus-types";

type DirectusEvent = Omit<CmsEvent, "gallery"> & {
  gallery: Array<
    Omit<CmsEvent["gallery"][number], "directus_files_id"> & {
      directus_files_id: string | null;
    }
  >;
};

export { DIRECTUS_URL } from "./directus-constants";

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

async function fetchCollection<T>(
  path: string,
  cacheProfile: "hours" | "minutes" = "hours",
): Promise<T[]> {
  "use cache";
  if (cacheProfile === "minutes") {
    cacheLife("minutes");
  } else {
    cacheLife("hours");
  }

  const response = await fetch(`${DIRECTUS_URL}/${path}`);
  if (!response.ok) {
    throw new Error(
      `Directus request failed for ${path}: ${response.status} ${response.statusText}`,
    );
  }

  const payload: unknown = await response.json();
  if (
    !isRecord(payload) ||
    !Array.isArray(payload.data) ||
    payload.data.some((item) => !isRecord(item))
  ) {
    throw new Error(`Directus returned an invalid response for ${path}`);
  }

  return payload.data as T[];
}

export async function getMembers() {
  const members = await fetchCollection<CmsMember>("items/Member");
  return members.toSorted((first, second) => first.priority - second.priority);
}

export async function getHistory() {
  const milestones = await fetchCollection<CmsHistory>(
    "items/History?fields=year,desc_ita,desc_eng",
  );
  return milestones.toSorted(
    (first, second) => Number(first.year) - Number(second.year),
  );
}

export async function getEvents() {
  const events = await fetchCollection<DirectusEvent>(
    "items/Event?fields=*,gallery.*",
  );
  const eventsWithValidGallery = events.map((event) => {
    const gallery = event.gallery.filter(
      (image): image is CmsEvent["gallery"][number] =>
        typeof image.directus_files_id === "string" &&
        image.directus_files_id.length > 0,
    );

    if (gallery.length < event.gallery.length) {
      console.warn(
        `Directus event "${event.title}" (id ${event.id}) has ${
          event.gallery.length - gallery.length
        } gallery item(s) without an asset; skipping them`,
      );
    }

    return { ...event, gallery };
  });

  return eventsWithValidGallery.toSorted(
    (first, second) => first.order_by - second.order_by,
  );
}

export async function getProjects() {
  const projects = await fetchCollection<CmsProject>(
    "items/Projects?fields=*,gallery.*",
    "minutes",
  );
  return projects.toSorted((first, second) => first.id - second.id);
}

export async function getSponsors() {
  const sponsors = await fetchCollection<CmsSponsor>("items/sponsor");
  return sponsors;
}
