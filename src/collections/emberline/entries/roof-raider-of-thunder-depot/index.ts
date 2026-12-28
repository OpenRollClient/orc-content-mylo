import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "116",
  name: {
    en: "Roof Raider of Thunder Depot",
    es: "Asaltante de techos de Patio Trueno",
    de: "Dachräuber von Donnerhof",
    fr: "Pillard des toits de Gare-Tonnerre",
    zh: "雷鸣车场的车顶劫匪",
    jp: "雷鳴車庫の屋根上の強盗",
  },
  flavor: {
    en: "Rumbling begins long before the first train. Boots drum above the mail car.",
    es: "El estruendo se adelanta al primer tren. Resuenan botas sobre el vagón postal.",
    de: "Lange vor dem ersten Zug beginnt das Grollen. Stiefel trommeln auf dem Postwagen.",
    fr: "Le grondement précède de loin le premier train. Des bottes martèlent le toit du wagon postal.",
    zh: "头班车未到，轰鸣早已响起。靴声在邮车顶上咚咚作响。",
    jp: "始発のはるか前から地鳴りがする。郵便車の屋根で靴音が響く。",
  },
  source: {
    collection: "emberline",
    origin: "mythos-original",
  },
  lineage: "dragon",
  printedKeywords: [],
  force: 1,
  rarity: "courtier",
  kind: "ally",
  cost: 2,
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "mill-self",
          amount: 1,
        },
        {
          kind: "generate-gold",
          amount: 1,
          restrictedKindFlags: ["Totem"],
        },
      ],
    },
    {
      trigger: "attack",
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
  abilityFamilies: ["modify-force", "mill", "generate-resource"],
  abilityNotes: [],
  rules: {
    forceModifiers: [
      {
        condition: "self-with-weapon",
        amount: 1,
        lineage: "none",
      },
    ],
  },
} satisfies IMythosOriginalEntry;
