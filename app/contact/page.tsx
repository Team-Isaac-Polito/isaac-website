import type { Metadata } from "next";
import { ContactContent } from "./contact-content";

export const metadata: Metadata = {
  title: "Contatti | Team ISAAC",
  description:
    "Contatta il Team ISAAC del Politecnico di Torino: scrivici per informazioni e collaborazioni.",
};

export default function ContactPage() {
  return <ContactContent />;
}
