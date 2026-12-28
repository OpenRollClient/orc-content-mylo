import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "020",
  name: {
    en: "Roof Raider of Kilnspire",
    es: "Asaltante de techos de Torrefuego",
    de: "Dachräuber von Ofenturm",
    fr: "Pillard des toits de Tour-Fournaise",
    zh: "窑塔的车顶劫匪",
    jp: "窯の塔の屋根上の強盗",
  },
  flavor: {
    en: "The bricks still glow at midnight. Boots drum above the mail car.",
    es: "Los ladrillos aún brillan a medianoche. Resuenan botas sobre el vagón postal.",
    de: "Um Mitternacht glühen die Ziegel noch. Stiefel trommeln auf dem Postwagen.",
    fr: "Les briques rougeoient encore à minuit. Des bottes martèlent le toit du wagon postal.",
    zh: "午夜时砖块仍泛着红光。靴声在邮车顶上咚咚作响。",
    jp: "真夜中も煉瓦は赤く光る。郵便車の屋根で靴音が響く。",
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
  abilityFamilies: ["modify-force"],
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
