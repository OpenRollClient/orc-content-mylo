import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "111",
  name: {
    en: "Glass Harpoon of Saltvault",
    es: "Arpón de cristal de Bóvedasal",
    de: "Glasharpune von Salzgewölbe",
    fr: "Harpon de verre de Voûte-Saline",
    zh: "盐窖的琉璃鱼叉",
    jp: "塩の蔵の硝子の銛",
  },
  flavor: {
    en: "Names bloom in salt on the walls. Its point catches the moon.",
    es: "Brotan nombres de sal en los muros. Su punta atrapa la luna.",
    de: "An den Wänden blühen Namen aus Salz. Die Spitze fängt den Mond ein.",
    fr: "Des noms de sel fleurissent sur les murs. Sa pointe accroche la lune.",
    zh: "盐花在墙上结成一个个名字。叉尖挑起一轮月。",
    jp: "壁に塩が浮き、人の名を描く。刃先が月を捉える。",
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
  cost: 2,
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
    "modify-force",
    "weapon-attachment",
    "damage-or-reflection",
  ],
  abilityNotes: [],
  rules: {
    forceModifiers: [
      {
        condition: "bearer",
        amount: 1,
        lineage: "none",
      },
    ],
  },
} satisfies IMythosOriginalEntry;
