import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "027",
  name: {
    en: "Midnight Omen of Nightwell",
    es: "Presagio de medianoche de Pozonoche",
    de: "Mitternachtsomen von Nachtbrunn",
    fr: "Présage de minuit de Puits-de-Nuit",
    zh: "夜井的午夜预兆",
    jp: "夜の井戸の真夜中の予兆",
  },
  flavor: {
    en: "Stars shine in the well at noon. Three bells ring beneath the earth.",
    es: "Las estrellas brillan en el pozo a mediodía. Tres campanas suenan bajo tierra.",
    de: "Mittags leuchten Sterne im Brunnen. Drei Glocken läuten unter der Erde.",
    fr: "À midi, des étoiles brillent dans le puits. Trois cloches sonnent sous terre.",
    zh: "正午，井中仍有星光。地下响起三口钟的鸣声。",
    jp: "真昼でも井戸の中に星が光る。地の底で三つの鐘が鳴る。",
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
  cost: 4,
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "mill-self",
          amount: 1,
        },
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
  abilityFamilies: ["mill", "draw", "generate-resource"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
