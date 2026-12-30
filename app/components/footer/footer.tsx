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
import { Socials } from "../hubjumbo/components";

export function Footer() {
  const { t } = useTranslation();
  const [currentYear, setCurrentYear] = useState<number | null>(null);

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
          <Image
            src="/polito_full_logo.png"
            width={200}
            height={100}
            alt="Logo del Politecnico di Torino"
          />
        </div>
        <hr className="my-6 border-white/20" />
        <p className="text-sm text-white/75">
          © {currentYear ? `${currentYear} ` : ""}Team ISAAC. {t("footer.rights")}
        </p>
      </div>
    </footer>
  );
}
