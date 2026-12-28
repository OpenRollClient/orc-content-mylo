import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "075",
  name: {
    en: "Ash Mirage of Firemouth",
    es: "Espejismo de ceniza de Bocafuego",
    de: "Aschenbild von Feuerschlund",
    fr: "Mirage de cendre de Gueule-de-Feu",
    zh: "火喉口的灰烬幻术",
    jp: "火吹き口の灰の蜃気楼",
  },
  flavor: {
    en: "The mountain breathes through iron grates. Two trains share a single shadow.",
    es: "La montaña respira por rejillas de hierro. Dos trenes comparten una sombra.",
    de: "Der Berg atmet durch Eisengitter. Zwei Züge teilen sich einen Schatten.",
    fr: "La montagne respire à travers des grilles de fer. Deux trains partagent une seule ombre.",
    zh: "山峦透过铁栅呼吸。两列火车共用一道影子。",
    jp: "山が鉄格子越しに息をする。二本の列車に影は一つ。",
  },
  source: {
    collection: "emberline",
    origin: "mythos-original",
  },
  lineage: "none",
  printedKeywords: [],
  force: null,
  rarity: "courtier",
  kind: "talisman",
  cost: 4,
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "draw",
          amount: 4,
          fromZones: "castle",
        },
        {
          kind: "generate-gold",
          amount: 2,
          restrictedKindFlags: ["Talisman"],
        },
      ],
    },
  ],
  abilityFamilies: ["draw", "generate-resource"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
