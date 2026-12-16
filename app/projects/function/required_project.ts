import { CmsProject } from "@/app/lib/directus-types";

export function requiredProject(projects: CmsProject[], generation: "mk1" | "mk2") {
  const project = projects.find((item) =>
    item.title.toLowerCase().includes(generation),
  );
  if (!project) {
    throw new Error(
      `Directus did not return the RESE.Q ${generation.toUpperCase()} project`,
    );
  }
  return project;
}