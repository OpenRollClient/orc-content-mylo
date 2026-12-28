import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "004",
  name: {
    en: "Roof Raider of Cinder Junction",
    es: "Asaltante de techos de Cruce Ceniza",
    de: "Dachräuber von Aschenkreuz",
    fr: "Pillard des toits de Croisée des Cendres",
    zh: "灰烬枢纽的车顶劫匪",
    jp: "灰の分岐点の屋根上の強盗",
  },
  flavor: {
    en: "Three rails vanish into black snow. Boots drum above the mail car.",
    es: "Tres rieles se pierden en la nieve negra. Resuenan botas sobre el vagón postal.",
    de: "Drei Schienen verlieren sich im schwarzen Schnee. Stiefel trommeln auf dem Postwagen.",
    fr: "Trois rails disparaissent sous la neige noire. Des bottes martèlent le toit du wagon postal.",
    zh: "三条铁轨消失在黑雪中。靴声在邮车顶上咚咚作响。",
    jp: "三本のレールが黒い雪に消える。郵便車の屋根で靴音が響く。",
  },
  source: {
    collection: "emberline",
    origin: "mythos-original",
  },
  lineage: "challenger",
  printedKeywords: ["Fury"],
  force: 2,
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
