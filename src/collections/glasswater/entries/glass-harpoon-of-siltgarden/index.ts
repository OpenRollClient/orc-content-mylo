import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "159",
  name: {
    en: "Glass Harpoon of Siltgarden",
    es: "Arpón de cristal de Jardín del Limo",
    de: "Glasharpune von Schlickgarten",
    fr: "Harpon de verre de Jardin de Vase",
    zh: "淤泥园的琉璃鱼叉",
    jp: "泥の庭の硝子の銛",
  },
  flavor: {
    en: "White lilies mark the buried streets. Its point catches the moon.",
    es: "Los lirios blancos señalan las calles sepultadas. Su punta atrapa la luna.",
    de: "Weiße Lilien säumen die verschütteten Straßen. Die Spitze fängt den Mond ein.",
    fr: "Des lys blancs dessinent les rues ensevelies. Sa pointe accroche la lune.",
    zh: "白百合勾出深埋的街巷。叉尖挑起一轮月。",
    jp: "白百合が埋もれた道を縁取る。刃先が月を捉える。",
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
  cost: 4,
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
          amount: 2,
          fromZones: "castle",
        },
      ],
    },
  ],
  abilityFamilies: ["modify-force", "weapon-attachment", "mill", "draw"],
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
