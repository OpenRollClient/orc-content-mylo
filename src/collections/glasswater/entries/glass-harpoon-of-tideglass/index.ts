import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "079",
  name: {
    en: "Glass Harpoon of Tideglass",
    es: "Arpón de cristal de Mareavidrio",
    de: "Glasharpune von Flutglas",
    fr: "Harpon de verre de Verremarée",
    zh: "潮镜台的琉璃鱼叉",
    jp: "潮鏡台の硝子の銛",
  },
  flavor: {
    en: "Each tide uncovers another mirror. Its point catches the moon.",
    es: "Cada marea descubre otro espejo. Su punta atrapa la luna.",
    de: "Jede Flut legt einen weiteren Spiegel frei. Die Spitze fängt den Mond ein.",
    fr: "Chaque marée découvre un autre miroir. Sa pointe accroche la lune.",
    zh: "每次潮来，又有一面镜子显露。叉尖挑起一轮月。",
    jp: "潮が動くたび、また一枚の鏡が現れる。刃先が月を捉える。",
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
          kind: "mill-self",
          amount: 1,
        },
        {
          kind: "draw",
          amount: 1,
          fromZones: "castle",
        },
        {
          kind: "mill-opponent",
          amount: 1,
        },
      ],
    },
  ],
  abilityFamilies: [
    "weapon-attachment",
    "modify-force",
    "mill",
    "draw",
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
