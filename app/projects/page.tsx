import type { Metadata } from "next";
import ProjectsContent from "./projects-content";

export const metadata: Metadata = {
  title: "Progetti | Team Isaac",
  description:
    "Dentro RESE.Q: il robot modulare del Team Isaac per esplorare ambienti pericolosi e supportare le operazioni di soccorso.",
};

export default function ProjectsPage() {
  return <ProjectsContent />;
}
