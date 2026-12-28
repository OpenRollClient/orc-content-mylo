import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "036",
  name: {
    en: "Roof Raider of Coppercut",
    es: "Asaltante de techos de Tajo Cobre",
    de: "Dachräuber von Kupferklamm",
    fr: "Pillard des toits de Faille de Cuivre",
    zh: "铜峡的车顶劫匪",
    jp: "銅の峡谷の屋根上の強盗",
  },
  flavor: {
    en: "Whistles echo for miles. Boots drum above the mail car.",
    es: "Los silbatos resuenan a kilómetros. Resuenan botas sobre el vagón postal.",
    de: "Die Pfiffe hallen kilometerweit. Stiefel trommeln auf dem Postwagen.",
    fr: "Les sifflets résonnent à des kilomètres. Des bottes martèlent le toit du wagon postal.",
    zh: "汽笛声回荡数里。靴声在邮车顶上咚咚作响。",
    jp: "汽笛がはるか遠くまで響く。郵便車の屋根で靴音が響く。",
  },
  source: {
    collection: "emberline",
    origin: "mythos-original",
  },
  lineage: "knight",
  printedKeywords: ["Fury"],
  force: 1,
  rarity: "courtier",
  kind: "ally",
  cost: 2,
  behavior: [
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
  abilityFamilies: ["damage-or-reflection", "attack-or-block"],
  abilityNotes: [],
  rules: {
    flags: ["AttackOnEntry"],
  },
} satisfies IMythosOriginalEntry;
