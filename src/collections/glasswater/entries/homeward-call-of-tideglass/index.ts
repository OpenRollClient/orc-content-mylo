import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "078",
  name: {
    en: "Homeward Call of Tideglass",
    es: "Llamado del hogar de Mareavidrio",
    de: "Heimatruf von Flutglas",
    fr: "Appel du foyer de Verremarée",
    zh: "潮镜台的归家咒",
    jp: "潮鏡台の帰郷の呼び声",
  },
  flavor: {
    en: "Each tide uncovers another mirror. A familiar whistle crosses the water.",
    es: "Cada marea descubre otro espejo. Un silbido familiar cruza el agua.",
    de: "Jede Flut legt einen weiteren Spiegel frei. Ein vertrauter Pfiff klingt übers Wasser.",
    fr: "Chaque marée découvre un autre miroir. Un sifflement familier traverse les eaux.",
    zh: "每次潮来，又有一面镜子显露。熟悉的口哨声掠过水面。",
    jp: "潮が動くたび、また一枚の鏡が現れる。懐かしい口笛が水面を渡る。",
  },
  source: {
    collection: "glasswater",
    origin: "mythos-original",
  },
  lineage: "none",
  printedKeywords: [],
  force: null,
  rarity: "royal",
  kind: "talisman",
  cost: 3,
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "draw",
          amount: 1,
          fromZones: "castle",
        },
        {
          kind: "mill-opponent",
          amount: 2,
        },
        {
          kind: "generate-gold",
          amount: 1,
          restrictedKindFlags: ["Ally"],
        },
      ],
    },
  ],
  abilityFamilies: ["draw", "damage-or-reflection", "generate-resource"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
