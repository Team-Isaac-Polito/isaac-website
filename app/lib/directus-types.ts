import { DIRECTUS_URL } from "./directus-constants";

export interface DirectusGalleryImage {
  id: number;
  directus_files_id: string;
}

export interface CmsMember {
  id: number;
  name: string;
  surname: string | null;
  role: string | null;
  field: string;
  email: string | null;
  linkedin: string | null;
  picture: string | null;
  priority: number;
}

export interface CmsEvent {
  id: number;
  title: string;
  description_ita: string | null;
  description_eng: string | null;
  date: string;
  order_by: number;
  gallery: Array<DirectusGalleryImage & { Event_id: number }>;
}

export interface CmsProjectSpecSection {
  title?: string | null;
  category: string;
  items: Array<{
    label: string;
    value: string;
    upgrade?: boolean;
  }>;
}

export interface CmsProject {
  id: number;
  title: string;
  description_ita: string | null;
  description_eng: string | null;
  specs_ita: CmsProjectSpecSection[] | null;
  specs_eng: CmsProjectSpecSection[] | null;
  gallery: Array<DirectusGalleryImage & { Projects_id: number }>;
  video: string | null;
  recruitment_banner_enabled?: boolean | null;
}

export interface CmsSponsor {
  id: number;
  name: string;
  logo: string;
  url: string;
  sorted: number;
}

export interface CmsHistory {
  year: string;
  desc_ita: string | null;
  desc_eng: string | null;
}

export function directusAssetUrl(
  assetId: string,
  options?: {
    width?: number;
    height?: number;
    quality?: number;
    fit?: "cover" | "contain" | "inside" | "outside";
  },
) {
  if (!assetId) {
    throw new Error("Cannot create a Directus asset URL without an asset ID");
  }

  const url = new URL(
    `/assets/${encodeURIComponent(assetId)}`,
    DIRECTUS_URL,
  );
  if (options) {
    for (const [key, value] of Object.entries(options)) {
      if (value !== undefined) url.searchParams.set(key, String(value));
    }
  }
  return url.toString();
}

export function getEventSlug(event: CmsEvent) {
  return `${getEventBaseSlug(event)}-${event.id}`;
}

export function getEventBaseSlug(event: CmsEvent) {
  const title = event.title
    .replace(/\b(?:19|20)\d{2}\b$/, "")
    .trim()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

  return title;
}
