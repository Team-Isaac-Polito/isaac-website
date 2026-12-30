"use client";

import Image from "next/image";
import Script from "next/script";
import {
  FaEnvelope,
  FaGithub,
  FaInstagram,
  FaLinkedin,
  FaYoutube,
} from "react-icons/fa";
import { Footer } from "../components/footer/footer";
import { MyNavbar } from "../components/hubjumbo/components/navbar/navbar";
import { useTranslation } from "../i18n/language-provider";
import { FollowTeam } from "../components/shared/FollowTeam/follow_team";

declare global {
  interface Window {
    Tally: {
      loadEmbeds: () => void;
    };
  }
}

export function ContactContent() {
  const { t } = useTranslation();
  const contactChannels = [
    {
      name: t("contact.channel.email"),
      detail: "team.isaac.polito@gmail.com",
      href: "mailto:team.isaac.polito@gmail.com",
      icon: <FaEnvelope />,
    },
    {
      name: "Instagram",
      detail: "@team_isaac_polito",
      href: "https://www.instagram.com/team_isaac_polito/",
      icon: <FaInstagram />,
    },
    {
      name: "LinkedIn",
      detail: "Team ISAAC",
      href: "https://it.linkedin.com/company/team-isaac-polito",
      icon: <FaLinkedin />,
    },
    {
      name: "YouTube",
      detail: "@TeamIsaacPoliTo",
      href: "https://www.youtube.com/@TeamIsaacPoliTo",
      icon: <FaYoutube />,
    },
    {
      name: "GitHub",
      detail: "Team-Isaac-Polito",
      href: "https://github.com/Team-Isaac-Polito",
      icon: <FaGithub />,
    },
  ];

  return (
    <>
      <MyNavbar />
      <main className="flex-1 bg-[#f6f5f0] text-[#1b1b3a]">
        <section
          aria-labelledby="contact-title"
          className="px-5 py-10 sm:px-8 sm:py-14"
        >
          <div className="mx-auto max-w-7xl">
            <header className="mb-8 max-w-3xl">
              <h1
                id="contact-title"
                className="text-4xl font-bold tracking-tight sm:text-5xl"
              >
                {t("contact.title")}
              </h1>
              <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#4f4f60] sm:text-lg">
                {t("contact.intro")}
              </p>
            </header>

            <section
              aria-labelledby="contact-channels-title"
              className="mb-8"
            >
              <h2 id="contact-channels-title" className="sr-only">
                {t("contact.channelsTitle")}
              </h2>
              <ul className="grid grid-cols-1 gap-3 min-[480px]:grid-cols-2 md:grid-cols-3 xl:grid-cols-5">
                {contactChannels.map((channel) => (
                  <li key={channel.name}>
                    <a
                      href={channel.href}
                      target={
                        channel.href.startsWith("https://")
                          ? "_blank"
                          : undefined
                      }
                      rel={
                        channel.href.startsWith("https://")
                          ? "noopener noreferrer"
                          : undefined
                      }
                      aria-label={`${channel.name}: ${channel.detail}`}
                      title={channel.detail}
                      className="group flex h-full min-h-28 min-w-0 items-center gap-3 rounded-xl border border-[#1b1b3a]/10 bg-white px-4 py-4 shadow-sm transition hover:-translate-y-1 hover:border-[#397778]/50 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#397778]"
                    >
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#397778]/10 text-lg text-[#397778] transition-colors group-hover:bg-[#397778] group-hover:text-white">
                        {channel.icon}
                      </span>
                      <span className="min-w-0">
                        <span className="block font-bold">{channel.name}</span>
                        <span className="mt-1 block break-words text-xs leading-snug text-[#4f4f60]">
                          {channel.detail}
                        </span>
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </section>

            <div className="grid gap-5 lg:grid-cols-2">
              <section
                aria-label={t("contact.formTitle")}
                className="min-w-0 overflow-hidden rounded-2xl border border-[#1b1b3a]/10 bg-white p-3 shadow-sm sm:p-5"
              >
                <iframe
                  data-tally-src="https://tally.so/embed/3xQyky?alignLeft=1&hideTitle=1&transparentBackground=1&dynamicHeight=1"
                  loading="lazy"
                  width="100%"
                  height="680"
                  frameBorder={0}
                  marginHeight={0}
                  marginWidth={0}
                  title={t("contact.formTitle")}
                  className="block min-h-[40rem] w-full"
                />
                <Script
                  src="https://tally.so/widgets/embed.js"
                  onReady={() => window.Tally.loadEmbeds()}
                />
              </section>

              <figure className="relative min-h-[32rem] overflow-hidden rounded-2xl bg-[#1b1b3a] lg:min-h-[42rem]">
                <Image
                  src="/site/about/about-us.png"
                  alt={t("contact.imageAlt")}
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover object-center"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#10102a]/90 via-[#10102a]/15 to-transparent"
                />
              </figure>
            </div>
          </div>
        </section>
      </main>
      <FollowTeam />
      <Footer />
    </>
  );
}
