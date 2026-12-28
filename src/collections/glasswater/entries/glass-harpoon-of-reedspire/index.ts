import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "031",
  name: {
    en: "Glass Harpoon of Reedspire",
    es: "Arpón de cristal de Torrejunco",
    de: "Glasharpune von Schilfturm",
    fr: "Harpon de verre de Tour-Roseau",
    zh: "芦苇塔的琉璃鱼叉",
    jp: "葦の塔の硝子の銛",
  },
  flavor: {
    en: "Herons nest above the flood line. Its point catches the moon.",
    es: "Las garzas anidan sobre la marca de la crecida. Su punta atrapa la luna.",
    de: "Reiher nisten über der Hochwassermarke. Die Spitze fängt den Mond ein.",
    fr: "Les hérons nichent au-dessus du niveau des crues. Sa pointe accroche la lune.",
    zh: "苍鹭在洪痕上方筑巢。叉尖挑起一轮月。",
    jp: "水の跡より高く、サギが巣を編む。刃先が月を捉える。",
  },
  source: {
    collection: "glasswater",
    origin: "mythos-original",
  },
  lineage: "none",
  printedKeywords: [],
  force: null,
  rarity: "courtier",
  kind: "weapon",
  cost: 3,
  behavior: [
    {
      trigger: "bearer-attack",
      goldCost: 0,
      operations: [
        {
          kind: "mill-opponent",
          amount: 1,
        },
      ],
    },
  ],
  abilityFamilies: [
    "damage-or-reflection",
    "weapon-attachment",
    "modify-force",
  ],
  abilityNotes: [],
  rules: {
    forceModifiers: [
      {
        condition: "bearer",
        amount: 2,
        lineage: "none",
      },
    ],
  },
} satisfies IMythosOriginalEntry;
