"use client";

import Image from "next/image";
import { IsaacButton } from "../shared/IsaacButton/isaac_button";
import { Socials } from "./components";
import { MyNavbar } from "./components/navbar/navbar";
import { useTranslation } from "../../i18n/language-provider";

export function HubJumbo({
  backgroundVideo,
  backgroundPoster,
}: {
  backgroundVideo?: string;
  backgroundPoster?: string;
}) {
  const { t } = useTranslation();

  return (
    <section
      aria-labelledby="home-title"
      className="relative isolate flex min-h-[36rem] w-full items-center justify-center overflow-hidden sm:min-h-[42rem]"
    >
      <div className="absolute top-0 left-0 right-0 z-30">
        <MyNavbar />
      </div>

      <article className="relative z-20 flex w-full flex-col items-center justify-center px-4 pb-12 pt-28 text-center text-white sm:px-6 sm:pb-16 sm:pt-32">
        <h1
          id="home-title"
          className="text-5xl font-extrabold tracking-tight drop-shadow-md sm:text-7xl"
        >
          Team ISAAC
        </h1>
        <p className="my-5 max-w-2xl text-lg font-medium drop-shadow-sm sm:text-2xl">
          {t("home.tagline")}
        </p>
        <Socials />
        <IsaacButton
          text={t("home.contact")}
          href="/contact"
          rel="noopener noreferrer"
        />
      </article>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 bg-[#1b1b3a]/25"
      />
      <div
        aria-hidden="true"
        className="isaac-pattern isaac-pattern-dark pointer-events-none absolute inset-0 z-[15] opacity-60"
      />
      {backgroundVideo ? (
        <video
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster={backgroundPoster}
        >
          <source src={backgroundVideo} type="video/mp4" />
        </video>
      ) : backgroundPoster ? (
        <Image
          src={backgroundPoster}
          alt=""
          fill
          priority
          sizes="100vw"
          className="pointer-events-none object-cover"
        />
      ) : null}
      <div
        aria-hidden="true"
        className="hero-media-fade pointer-events-none absolute inset-x-0 bottom-0 z-[16]"
      />
    </section>
  );
}