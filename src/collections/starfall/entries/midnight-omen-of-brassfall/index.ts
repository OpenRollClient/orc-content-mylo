import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "107",
  name: {
    en: "Midnight Omen of Brassfall",
    es: "Presagio de medianoche de Salto de Latón",
    de: "Mitternachtsomen von Messingfall",
    fr: "Présage de minuit de Chute-de-Laiton",
    zh: "黄铜瀑的午夜预兆",
    jp: "真鍮の滝の真夜中の予兆",
  },
  flavor: {
    en: "Broken clockwork clogs the waterfall. Three bells ring beneath the earth.",
    es: "Engranajes rotos atascan la cascada. Tres campanas suenan bajo tierra.",
    de: "Zerbrochene Zahnräder stauen den Wasserfall. Drei Glocken läuten unter der Erde.",
    fr: "Des rouages brisés obstruent la cascade. Trois cloches sonnent sous terre.",
    zh: "破碎的齿轮堵住了瀑布。地下响起三口钟的鸣声。",
    jp: "壊れた歯車が滝の流れをせき止める。地の底で三つの鐘が鳴る。",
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
          restrictedKindFlags: ["Ally"],
        },
      ],
    },
  ],
  abilityFamilies: ["mill", "draw", "generate-resource"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
