"use client";

import Image from "next/image";
import {
  FaGithub,
  FaInstagram,
  FaLinkedin,
  FaYoutube,
} from "react-icons/fa";
import { useEffect, useState } from "react";
import { useTranslation } from "../../i18n/language-provider";

export function Footer() {
  const { t } = useTranslation();
  const [currentYear, setCurrentYear] = useState<number | null>(null);
  const socialLinks = [
    {
      name: "GitHub",
      href: "https://github.com/Team-Isaac-Polito",
      icon: <FaGithub />,
    },
    {
      name: "Instagram",
      href: "https://www.instagram.com/team_isaac_polito/",
      icon: <FaInstagram />,
    },
    {
      name: "LinkedIn",
      href: "https://it.linkedin.com/company/team-isaac-polito",
      icon: <FaLinkedin />,
    },
    {
      name: "YouTube",
      href: "https://www.youtube.com/@TeamIsaacPoliTo",
      icon: <FaYoutube />,
    },
  ];

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      setCurrentYear(new Date().getFullYear());
    });
    return () => window.cancelAnimationFrame(frame);
  }, []);

  return (
    <footer className="isaac-pattern isaac-pattern-dark bg-[#1b1b3a] text-white">
      <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:py-10">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <Image
              width={73}
              height={101}
              src="/favicon.svg"
              className="h-20 w-auto"
              alt=""
            />
            <span className="font-display text-3xl uppercase tracking-wider sm:text-4xl">
              Team ISAAC
            </span>
          </div>
          <ul className="flex items-center gap-3">
            {socialLinks.map((social) => (
              <li key={social.name}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-white/25 text-lg text-white transition-colors hover:border-yellow-isaac hover:text-yellow-isaac focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-yellow-isaac"
                >
                  {social.icon}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <hr className="my-6 border-white/20" />
        <p className="text-sm text-white/75">
          © {currentYear ? `${currentYear} ` : ""}Team ISAAC. {t("footer.rights")}
        </p>
      </div>
    </footer>
  );
}
