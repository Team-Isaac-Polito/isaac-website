import type { TranslationKey } from "../i18n/translations";

const eventTranslationKeys: Record<
  string,
  { name: TranslationKey; category: TranslationKey; description: TranslationKey }
> = {
  "maker-faire": {
    name: "events.name.maker-faire",
    category: "events.category.maker-faire",
    description: "events.description.maker-faire",
  },
  "robocup-rescue": {
    name: "events.name.robocup-rescue",
    category: "events.category.robocup-rescue",
    description: "events.description.robocup-rescue",
  },
  "notte-dei-ricercatori": {
    name: "events.name.notte-dei-ricercatori",
    category: "events.category.notte-dei-ricercatori",
    description: "events.description.notte-dei-ricercatori",
  },
  "a-t": {
    name: "events.name.a-t",
    category: "events.category.a-t",
    description: "events.description.a-t",
  },
  "biennale-tecnologia": {
    name: "events.name.biennale-tecnologia",
    category: "events.category.biennale-tecnologia",
    description: "events.description.biennale-tecnologia",
  },
  "pi-day": {
    name: "events.name.pi-day",
    category: "events.category.pi-day",
    description: "events.description.pi-day",
  },
  "masterclass-design-3d-printing-task-management": {
    name: "events.name.masterclass-design-3d-printing-task-management",
    category: "events.category.masterclass-design-3d-printing-task-management",
    description: "events.description.masterclass-design-3d-printing-task-management",
  },
};

export function getEventTranslationKeys(slug: string) {
  const keys = eventTranslationKeys[slug];
  if (!keys) {
    throw new Error(`Missing event translations for "${slug}"`);
  }
  return keys;
}

export function isKnownEventSlug(slug: string) {
  return slug in eventTranslationKeys;
}
