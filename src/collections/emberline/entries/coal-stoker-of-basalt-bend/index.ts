import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "056",
  name: {
    en: "Coal Stoker of Basalt Bend",
    es: "Fogonero de Curvabasalto",
    de: "Heizer von Basaltbogen",
    fr: "Chauffeur de locomotive de Boucle de Basalte",
    zh: "玄武岩弯道的司炉工",
    jp: "玄武岩のカーブの機関助士",
  },
  flavor: {
    en: "The gorge swallows the last carriage first. Every shovelful buys another mile.",
    es: "La quebrada se traga primero el último vagón. Cada palada compra un kilómetro más.",
    de: "Die Schlucht verschluckt den letzten Wagen zuerst. Jede Schaufel bringt den Zug weiter.",
    fr: "Le ravin avale le dernier wagon en premier. Chaque pelletée gagne un kilomètre.",
    zh: "峡谷先吞下末节车厢。每一铲煤都能多跑一程。",
    jp: "谷は最後尾の車両からのみ込む。石炭をひとすくい、また一里進む。",
  },
  source: {
    collection: "emberline",
    origin: "mythos-original",
  },
  lineage: "dragon",
  printedKeywords: [],
  force: 4,
  rarity: "courtier",
  kind: "ally",
  cost: 5,
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "draw",
          amount: 1,
          fromZones: "castle",
        },
      ],
    },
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
  ],
  abilityFamilies: ["draw", "modify-force"],
  abilityNotes: [],
  rules: {
    forceModifiers: [
      {
        condition: "self-if-alone",
        amount: 1,
        lineage: "none",
      },
    ],
  },
} satisfies IMythosOriginalEntry;
