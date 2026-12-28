import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "155",
  name: {
    en: "Midnight Omen of Dawnscar",
    es: "Presagio de medianoche de Cicatriz del Alba",
    de: "Mitternachtsomen von Morgennarbe",
    fr: "Présage de minuit de Cicatrice du Jour",
    zh: "晓痕谷的午夜预兆",
    jp: "暁の傷跡の真夜中の予兆",
  },
  flavor: {
    en: "The crater still glows before sunrise. Three bells ring beneath the earth.",
    es: "El cráter aún brilla antes del amanecer. Tres campanas suenan bajo tierra.",
    de: "Vor Sonnenaufgang glüht der Krater noch immer. Drei Glocken läuten unter der Erde.",
    fr: "Le cratère luit encore avant l’aube. Trois cloches sonnent sous terre.",
    zh: "日出前，陨坑仍泛着微光。地下响起三口钟的鸣声。",
    jp: "日の出前には今も隕石孔が光る。地の底で三つの鐘が鳴る。",
  },
  source: {
    collection: "starfall",
    origin: "mythos-original",
  },
  lineage: "none",
  printedKeywords: [],
  force: null,
  rarity: "courtier",
  kind: "talisman",
  cost: 3,
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "mill-self",
          amount: 2,
        },
        {
          kind: "draw",
          amount: 3,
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
  abilityFamilies: ["mill", "draw", "generate-resource"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
