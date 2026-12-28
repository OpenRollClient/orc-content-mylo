import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "057",
  name: {
    en: "Chain Rider of Basalt Bend",
    es: "Jinete de cadenas de Curvabasalto",
    de: "Kettenreiter von Basaltbogen",
    fr: "Cavalier des chaînes de Boucle de Basalte",
    zh: "玄武岩弯道的链骑手",
    jp: "玄武岩のカーブの鎖乗り",
  },
  flavor: {
    en: "The gorge swallows the last carriage first. The safest seat swings between cars.",
    es: "La quebrada se traga primero el último vagón. El asiento más seguro cuelga entre vagones.",
    de: "Die Schlucht verschluckt den letzten Wagen zuerst. Der sicherste Sitz schwingt zwischen den Wagen.",
    fr: "Le ravin avale le dernier wagon en premier. Le siège le plus sûr se balance entre les wagons.",
    zh: "峡谷先吞下末节车厢。最安全的座位悬在车厢之间。",
    jp: "谷は最後尾の車両からのみ込む。一番安全な席は車両の間で揺れる。",
  },
  source: {
    collection: "emberline",
    origin: "mythos-original",
  },
  lineage: "knight",
  printedKeywords: ["Unblockable"],
  force: 2,
  rarity: "courtier",
  kind: "ally",
  cost: 4,
  behavior: [
    {
      trigger: "damage-to-castle",
      goldCost: 0,
      operations: [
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
  abilityFamilies: ["draw", "damage-or-reflection", "attack-or-block"],
  abilityNotes: [],
  rules: {
    flags: ["Unblockable"],
  },
} satisfies IMythosOriginalEntry;
