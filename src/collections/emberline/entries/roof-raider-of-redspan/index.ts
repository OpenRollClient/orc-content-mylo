import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "084",
  name: {
    en: "Roof Raider of Redspan",
    es: "Asaltante de techos de Puente Rojo",
    de: "Dachräuber von Rotbrück",
    fr: "Pillard des toits de Pont-Rouge",
    zh: "赤桥的车顶劫匪",
    jp: "赤橋の屋根上の強盗",
  },
  flavor: {
    en: "Lava flows beneath the sleepers. Boots drum above the mail car.",
    es: "La lava fluye bajo los durmientes. Resuenan botas sobre el vagón postal.",
    de: "Unter den Schwellen fließt Lava. Stiefel trommeln auf dem Postwagen.",
    fr: "La lave coule sous les traverses. Des bottes martèlent le toit du wagon postal.",
    zh: "岩浆在枕木下流淌。靴声在邮车顶上咚咚作响。",
    jp: "枕木の下を溶岩が流れる。郵便車の屋根で靴音が響く。",
  },
  source: {
    collection: "emberline",
    origin: "mythos-original",
  },
  lineage: "knight",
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
          kind: "mill-opponent",
          amount: 1,
        },
      ],
    },
  ],
  abilityFamilies: ["damage-or-reflection", "modify-force"],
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
