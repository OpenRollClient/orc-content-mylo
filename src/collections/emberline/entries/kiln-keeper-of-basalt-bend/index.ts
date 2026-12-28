import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "051",
  name: {
    en: "Kiln Keeper of Basalt Bend",
    es: "Guardián del horno de Curvabasalto",
    de: "Ofenhüter von Basaltbogen",
    fr: "Gardien du four de Boucle de Basalte",
    zh: "玄武岩弯道的守窑人",
    jp: "玄武岩のカーブの窯番",
  },
  flavor: {
    en: "The gorge swallows the last carriage first. A blue flame means good clay.",
    es: "La quebrada se traga primero el último vagón. La llama azul anuncia buena arcilla.",
    de: "Die Schlucht verschluckt den letzten Wagen zuerst. Blaue Flammen verraten guten Ton.",
    fr: "Le ravin avale le dernier wagon en premier. Une flamme bleue annonce une bonne argile.",
    zh: "峡谷先吞下末节车厢。蓝色火苗是好陶土的兆头。",
    jp: "谷は最後尾の車両からのみ込む。青い炎は良い土のしるしだ。",
  },
  source: {
    collection: "emberline",
    origin: "mythos-original",
  },
  lineage: "knight",
  printedKeywords: [],
  force: 1,
  rarity: "vassal",
  kind: "ally",
  cost: 1,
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
