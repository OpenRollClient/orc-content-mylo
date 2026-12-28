import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "041",
  name: {
    en: "Chain Rider of Coppercut",
    es: "Jinete de cadenas de Tajo Cobre",
    de: "Kettenreiter von Kupferklamm",
    fr: "Cavalier des chaînes de Faille de Cuivre",
    zh: "铜峡的链骑手",
    jp: "銅の峡谷の鎖乗り",
  },
  flavor: {
    en: "Whistles echo for miles. The safest seat swings between cars.",
    es: "Los silbatos resuenan a kilómetros. El asiento más seguro cuelga entre vagones.",
    de: "Die Pfiffe hallen kilometerweit. Der sicherste Sitz schwingt zwischen den Wagen.",
    fr: "Les sifflets résonnent à des kilomètres. Le siège le plus sûr se balance entre les wagons.",
    zh: "汽笛声回荡数里。最安全的座位悬在车厢之间。",
    jp: "汽笛がはるか遠くまで響く。一番安全な席は車両の間で揺れる。",
  },
  source: {
    collection: "emberline",
    origin: "mythos-original",
  },
  lineage: "dragon",
  printedKeywords: ["Unblockable"],
  force: 3,
  rarity: "courtier",
  kind: "ally",
  cost: 5,
  behavior: [
    {
      trigger: "damage-to-castle",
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
    flags: ["Unblockable"],
  },
} satisfies IMythosOriginalEntry;
