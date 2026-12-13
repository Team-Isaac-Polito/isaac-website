"use client";

import Link from "next/link";
import { useState } from "react";
import { useTranslation } from "../../i18n/language-provider";

const divisions = [
  {
    name: "Software",
    teamArea: "software",
    number: "01",
    description:
      "Diamo intelligenza ai robot: sviluppiamo il software che collega sensori, algoritmi e attuatori, trasformando i dati in decisioni e movimenti.",
    focus: ["Software embedded", "Navigazione", "Interfacce digitali"],
  },
  {
    name: "Management",
    teamArea: "management",
    number: "02",
    description:
      "Coordiniamo le attività e aiutiamo le idee a diventare progetti concreti. Organizziamo il lavoro, seguiamo le collaborazioni e teniamo unito il team.",
    focus: ["Pianificazione", "Collaborazioni", "Organizzazione"],
  },
  {
    name: "Meccanica",
    teamArea: "meccanica",
    number: "03",
    description:
      "Progettiamo e realizziamo la struttura dei robot. Dalla modellazione CAD alla prototipazione, scegliamo soluzioni e materiali adatti alle missioni.",
    focus: ["Progettazione CAD", "Prototipazione", "Strutture robotiche"],
  },
  {
    name: "Elettronica",
    teamArea: "elettronica",
    number: "04",
    description:
      "Progettiamo i circuiti e integriamo l’hardware del robot. Sensori, attuatori e sistemi di alimentazione lavorano insieme in modo affidabile.",
    focus: ["Circuiti", "Sensori e attuatori", "Integrazione hardware"],
  },
  {
    name: "Comunicazione",
    teamArea: "comunicazione",
    number: "05",
    description:
      "Raccontiamo il team e i suoi progetti, curando la presenza online e gli incontri con il pubblico durante fiere, eventi e dimostrazioni.",
    focus: ["Divulgazione", "Eventi", "Contenuti digitali"],
  },
];

export function Divisions() {
  const { language, t } = useTranslation();
  const [activeDivisionIndex, setActiveDivisionIndex] = useState(0);
  const activeDivision = divisions[activeDivisionIndex];
  const divisionNames = {
    Software: "Software",
    Management: "Management",
    Meccanica: language === "en" ? "Mechanics" : "Meccanica",
    Elettronica: language === "en" ? "Electronics" : "Elettronica",
    Comunicazione: language === "en" ? "Communications" : "Comunicazione",
  };
  const descriptions = {
    Software: language === "en"
      ? "We give robots intelligence: we develop the software connecting sensors, algorithms and actuators, turning data into decisions and movement."
      : divisions[0].description,
    Management: language === "en"
      ? "We coordinate activities and turn ideas into real projects. We organise work, manage partnerships and bring the team together."
      : divisions[1].description,
    Meccanica: language === "en"
      ? "We design and build the robot structure. From CAD modelling to prototyping, we choose solutions and materials suited to each mission."
      : divisions[2].description,
    Elettronica: language === "en"
      ? "We design circuits and integrate the robot's hardware. Sensors, actuators and power systems work together reliably."
      : divisions[3].description,
    Comunicazione: language === "en"
      ? "We share the team's story and projects, managing our online presence and meeting the public at fairs, events and demonstrations."
      : divisions[4].description,
  };
  const visibleName = divisionNames[activeDivision.name as keyof typeof divisionNames];
  const introText =
    language === "en"
      ? "From mechanics to software, each area contributes to our robots."
      : t("home.divisions.description");

  return (
    <section
      id="divisioni"
      aria-labelledby="divisions-title"
      className="isaac-pattern scroll-mt-8 bg-white px-4 py-16 text-gray-900 sm:px-6 sm:py-24"
    >
      <div className="mx-auto max-w-6xl">
        <h2
          id="divisions-title"
          className="mb-3 text-center text-4xl tracking-tight sm:text-5xl"
        >
          {t("home.divisions.title")}
        </h2>
        <p className="mx-auto mb-10 max-w-2xl text-center text-lg leading-relaxed text-gray-600 sm:mb-14 sm:text-xl">
          {introText}
        </p>

        <div className="grid gap-8 md:grid-cols-[minmax(16rem,0.8fr)_minmax(0,1.5fr)] md:items-center md:gap-12">
          <div
            role="group"
            aria-label={t("home.divisions.select")}
            className="flex flex-col gap-2"
          >
            {divisions.map((division, index) => {
              const isActive = index === activeDivisionIndex;

              return (
                <button
                  key={division.name}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveDivisionIndex(index)}
                  className={`division-choice ${
                    isActive ? "division-choice-active" : ""
                  }`}
                >
                  <span className="flex items-center gap-3 text-lg font-semibold sm:text-xl">
                    <span
                      className={`text-xs font-bold tracking-widest ${
                        isActive ? "text-[#397778]" : "text-gray-400"
                      }`}
                    >
                      {division.number}
                    </span>
                    {divisionNames[division.name as keyof typeof divisionNames]}
                  </span>
                </button>
              );
            })}
          </div>

          <div
            key={activeDivision.name}
            aria-live="polite"
            className="division-panel-enter isaac-pattern isaac-pattern-dark relative flex min-h-[22rem] flex-col justify-between overflow-hidden rounded-3xl bg-[#1b1b3a] p-7 text-white shadow-xl sm:min-h-[26rem] sm:p-10"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -right-4 -top-16 select-none text-[12rem] font-black leading-none text-white/[0.04] sm:-right-2 sm:-top-24 sm:text-[18rem]"
            >
              {activeDivision.number}
            </span>
            <div className="relative">
              <p className="mb-5 text-xs font-bold uppercase tracking-[0.24em] text-[#73b9b4]">
                {t("home.divisions.area")} {activeDivision.number} · Team ISAAC
              </p>
              <h3 className="text-3xl font-bold tracking-tight sm:text-5xl">
                {visibleName}
              </h3>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg">
                {descriptions[activeDivision.name as keyof typeof descriptions]}
              </p>
            </div>
            <Link
              href={`/about?area=${activeDivision.teamArea}#aree-team`}
              className="isaac-cta isaac-cta--light mt-6 self-start"
            >
              <span className="isaac-cta-label">
                {t("home.divisions.meetTeam")}
              </span>
              <span aria-hidden="true" className="isaac-cta-arrow">
                <svg viewBox="0 0 24 24" fill="none">
                  <path
                    d="M5 12h13m-5-5 5 5-5 5"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                  />
                </svg>
              </span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
