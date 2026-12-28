import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "095",
  name: {
    en: "Glass Harpoon of Quiet Stairs",
    es: "Arpón de cristal de Gradas Mudas",
    de: "Glasharpune von Stillstiege",
    fr: "Harpon de verre de Marche-Muette",
    zh: "静阶的琉璃鱼叉",
    jp: "静寂の階の硝子の銛",
  },
  flavor: {
    en: "The last step leads into the sky. Its point catches the moon.",
    es: "El último peldaño da al cielo. Su punta atrapa la luna.",
    de: "Die letzte Stufe führt in den Himmel. Die Spitze fängt den Mond ein.",
    fr: "La dernière marche débouche sur le ciel. Sa pointe accroche la lune.",
    zh: "最后一级台阶通往天空。叉尖挑起一轮月。",
    jp: "最後の一段は空へ続く。刃先が月を捉える。",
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
      trigger: "block",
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
