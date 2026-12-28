import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "094",
  name: {
    en: "Homeward Call of Quiet Stairs",
    es: "Llamado del hogar de Gradas Mudas",
    de: "Heimatruf von Stillstiege",
    fr: "Appel du foyer de Marche-Muette",
    zh: "静阶的归家咒",
    jp: "静寂の階の帰郷の呼び声",
  },
  flavor: {
    en: "The last step leads into the sky. A familiar whistle crosses the water.",
    es: "El último peldaño da al cielo. Un silbido familiar cruza el agua.",
    de: "Die letzte Stufe führt in den Himmel. Ein vertrauter Pfiff klingt übers Wasser.",
    fr: "La dernière marche débouche sur le ciel. Un sifflement familier traverse les eaux.",
    zh: "最后一级台阶通往天空。熟悉的口哨声掠过水面。",
    jp: "最後の一段は空へ続く。懐かしい口笛が水面を渡る。",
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
          restrictedKindFlags: ["Weapon"],
        },
      ],
    },
  ],
  abilityFamilies: ["draw", "damage-or-reflection", "generate-resource"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
