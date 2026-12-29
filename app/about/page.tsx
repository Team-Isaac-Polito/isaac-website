import type { Metadata } from "next";
import { Suspense } from "react";
import { Footer } from "../components/footer/footer";
import { AboutPage } from "../components/about/about";
import { TeamAreas } from "../components/about/team-areas";
import type { CmsMember } from "../lib/directus-types";
import { getHistory, getMembers } from "../lib/directus";

export const metadata: Metadata = {
  title: "About | Team USAAC",
  description:
    "Scopri il Team ISAAC del Politecnico di Torino, la sua storia e le persone che costruiscono i nostri robot.",
};

type AboutPageSearchParams = PageProps<"/about">["searchParams"];

async function RequestedTeamAreas({
  members,
  searchParams,
}: {
  members: CmsMember[];
  searchParams: AboutPageSearchParams;
}) {
  const { area } = await searchParams;
  const requestedArea = Array.isArray(area) ? area[0] : area;

  return (
    <TeamAreas
      key={requestedArea}
      members={members}
      requestedArea={requestedArea}
    />
  );
}

export default async function About({
  searchParams,
}: PageProps<"/about">) {
  const [members, milestones] = await Promise.all([getMembers(), getHistory()]);

  return (
    <>
      <AboutPage
        milestones={milestones}
        teamAreas={
          <Suspense fallback={<TeamAreas members={members} />}>
            <RequestedTeamAreas
              members={members}
              searchParams={searchParams}
            />
          </Suspense>
        }
      />
      <Footer />
    </>
  );
}
