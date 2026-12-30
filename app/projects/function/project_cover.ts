import { CmsProject, directusAssetUrl } from "@/app/lib/directus-types";

export function projectCover(project: CmsProject, width: number, height: number) {
  const assetId = project.gallery[0]?.directus_files_id;
  if (!assetId) {
    throw new Error(`Directus project "${project.title}" has no gallery cover`);
  }
  return directusAssetUrl(assetId, {
    width,
    height,
    quality: 85,
    fit: "cover",
  });
}