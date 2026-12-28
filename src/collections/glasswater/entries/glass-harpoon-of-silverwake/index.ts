import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "047",
  name: {
    en: "Glass Harpoon of Silverwake",
    es: "Arpón de cristal de Surcoplata",
    de: "Glasharpune von Silberwasser",
    fr: "Harpon de verre de Sillage-d’Argent",
    zh: "银波湾的琉璃鱼叉",
    jp: "銀波の入江の硝子の銛",
  },
  flavor: {
    en: "Oars write silver across the dark. Its point catches the moon.",
    es: "Los remos trazan plata en la oscuridad. Su punta atrapa la luna.",
    de: "Ruder zeichnen Silber ins Dunkel. Die Spitze fängt den Mond ein.",
    fr: "Les rames tracent des traits d’argent dans le noir. Sa pointe accroche la lune.",
    zh: "船桨在夜色里划出银痕。叉尖挑起一轮月。",
    jp: "櫂が闇に銀の筋を引く。刃先が月を捉える。",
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
      trigger: "block",
      goldCost: 0,
      operations: [
        {
          kind: "draw",
          amount: 1,
          fromZones: "castle",
        },
      ],
    },
  ],
  abilityFamilies: ["draw", "weapon-attachment", "modify-force"],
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
