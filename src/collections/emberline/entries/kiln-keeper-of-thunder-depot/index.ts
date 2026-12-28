import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "115",
  name: {
    en: "Kiln Keeper of Thunder Depot",
    es: "Guardián del horno de Patio Trueno",
    de: "Ofenhüter von Donnerhof",
    fr: "Gardien du four de Gare-Tonnerre",
    zh: "雷鸣车场的守窑人",
    jp: "雷鳴車庫の窯番",
  },
  flavor: {
    en: "Rumbling begins long before the first train. A blue flame means good clay.",
    es: "El estruendo se adelanta al primer tren. La llama azul anuncia buena arcilla.",
    de: "Lange vor dem ersten Zug beginnt das Grollen. Blaue Flammen verraten guten Ton.",
    fr: "Le grondement précède de loin le premier train. Une flamme bleue annonce une bonne argile.",
    zh: "头班车未到，轰鸣早已响起。蓝色火苗是好陶土的兆头。",
    jp: "始発のはるか前から地鳴りがする。青い炎は良い土のしるしだ。",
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
          amount: 1,
          duration: "turn",
        },
      ],
    },
    {
      trigger: "attack",
      goldCost: 0,
      operations: [
        {
          kind: "mill-opponent",
          amount: 1,
        },
      ],
    },
  ],
  abilityFamilies: ["modify-force", "damage-or-reflection"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
