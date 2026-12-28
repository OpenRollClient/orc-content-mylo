import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "067",
  name: {
    en: "Kiln Keeper of Firemouth",
    es: "Guardián del horno de Bocafuego",
    de: "Ofenhüter von Feuerschlund",
    fr: "Gardien du four de Gueule-de-Feu",
    zh: "火喉口的守窑人",
    jp: "火吹き口の窯番",
  },
  flavor: {
    en: "The mountain breathes through iron grates. A blue flame means good clay.",
    es: "La montaña respira por rejillas de hierro. La llama azul anuncia buena arcilla.",
    de: "Der Berg atmet durch Eisengitter. Blaue Flammen verraten guten Ton.",
    fr: "La montagne respire à travers des grilles de fer. Une flamme bleue annonce une bonne argile.",
    zh: "山峦透过铁栅呼吸。蓝色火苗是好陶土的兆头。",
    jp: "山が鉄格子越しに息をする。青い炎は良い土のしるしだ。",
  },
  source: {
    collection: "emberline",
    origin: "mythos-original",
  },
  lineage: "challenger",
  printedKeywords: [],
  force: 1,
  rarity: "vassal",
  kind: "ally",
  cost: 2,
  behavior: [
    {
      trigger: "block",
      goldCost: 0,
      operations: [
        {
          kind: "increase-own-force",
          amount: 2,
          duration: "turn",
        },
      ],
    },
  ],
  abilityFamilies: ["modify-force"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
