import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "052",
  name: {
    en: "Roof Raider of Basalt Bend",
    es: "Asaltante de techos de Curvabasalto",
    de: "Dachräuber von Basaltbogen",
    fr: "Pillard des toits de Boucle de Basalte",
    zh: "玄武岩弯道的车顶劫匪",
    jp: "玄武岩のカーブの屋根上の強盗",
  },
  flavor: {
    en: "The gorge swallows the last carriage first. Boots drum above the mail car.",
    es: "La quebrada se traga primero el último vagón. Resuenan botas sobre el vagón postal.",
    de: "Die Schlucht verschluckt den letzten Wagen zuerst. Stiefel trommeln auf dem Postwagen.",
    fr: "Le ravin avale le dernier wagon en premier. Des bottes martèlent le toit du wagon postal.",
    zh: "峡谷先吞下末节车厢。靴声在邮车顶上咚咚作响。",
    jp: "谷は最後尾の車両からのみ込む。郵便車の屋根で靴音が響く。",
  },
  source: {
    collection: "emberline",
    origin: "mythos-original",
  },
  lineage: "challenger",
  printedKeywords: [],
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
