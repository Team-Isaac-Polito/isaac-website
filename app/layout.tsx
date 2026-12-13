import type { Metadata } from "next";
import { Raleway, Staatliches } from "next/font/google";
import { LanguageProvider } from "./i18n/language-provider";
import "./globals.css";

const raleway = Raleway({
  variable: "--font-raleway",
  subsets: ["latin"],
});

const staatliches = Staatliches({
  variable: "--font-staatliches",
  subsets: ["latin"],
  weight: "400",
});


export const metadata: Metadata = {
  title: "Team ISAAC",
  description: "Politecnico di Torino team building robots for search and rescue.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="it"
      data-scroll-behavior="smooth"
      className={`${raleway.variable} ${staatliches.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
