import type { Metadata } from "next";
import { Footer } from "../components/footer/footer";
import { AboutPage } from "../components/about/about";
import { getMembers } from "../lib/directus";

export const metadata: Metadata = {
  title: "About | Team USAAC",
  description:
    "Scopri il Team ISAAC del Politecnico di Torino, la sua storia e le persone che costruiscono i nostri robot.",
};

export default async function About() {
  const members = await getMembers();

  return (
    <>
      <AboutPage members={members} />
      <Footer />
    </>
  );
}
