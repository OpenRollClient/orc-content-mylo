import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "059",
  name: {
    en: "Midnight Omen of Blue Meridian",
    es: "Presagio de medianoche de Meridiano Azul",
    de: "Mitternachtsomen von Blaumeridian",
    fr: "Présage de minuit de Méridien Bleu",
    zh: "蓝子午线的午夜预兆",
    jp: "青の子午線の真夜中の予兆",
  },
  flavor: {
    en: "A cobalt line divides the ruins. Three bells ring beneath the earth.",
    es: "Una línea de cobalto divide las ruinas. Tres campanas suenan bajo tierra.",
    de: "Eine kobaltblaue Linie teilt die Ruinen. Drei Glocken läuten unter der Erde.",
    fr: "Un trait bleu cobalt divise les ruines. Trois cloches sonnent sous terre.",
    zh: "一道钴蓝色的线横贯废墟。地下响起三口钟的鸣声。",
    jp: "瑠璃色の線が廃墟を二分する。地の底で三つの鐘が鳴る。",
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
  cost: 2,
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "draw",
          amount: 2,
          fromZones: "castle",
        },
        {
          kind: "generate-gold",
          amount: 1,
          restrictedKindFlags: ["Ally"],
        },
      ],
    },
  ],
  abilityFamilies: ["draw", "generate-resource"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
