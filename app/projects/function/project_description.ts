import { CmsProject } from "@/app/lib/directus-types";

export function projectDescription(project: CmsProject, language: string) {
  const primary =
    language === "it" ? project.description_ita : project.description_eng;
  const secondary =
    language === "it" ? project.description_eng : project.description_ita;
  return primary || secondary || "";
}