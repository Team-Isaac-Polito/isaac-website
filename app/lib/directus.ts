import "server-only";
import { cacheLife } from "next/cache";
import { DIRECTUS_URL } from "./directus-constants";
import type {
  CmsEvent,
  CmsMember,
  CmsProject,
  CmsSponsor,
} from "./directus-types";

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

export async function getEvents() {
  const events = await fetchCollection<CmsEvent>(
    "items/Event?fields=*,gallery.*",
  );
  return events.toSorted((first, second) => first.order_by - second.order_by);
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
  console.log("Sponsors fetched:", sponsors);
  return sponsors;
}
