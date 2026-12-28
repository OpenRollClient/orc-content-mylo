import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "093",
  name: {
    en: "Veil of Rain of Quiet Stairs",
    es: "Velo de lluvia de Gradas Mudas",
    de: "Regenschleier von Stillstiege",
    fr: "Voile de pluie de Marche-Muette",
    zh: "静阶的雨幕术",
    jp: "静寂の階の雨の帳",
  },
  flavor: {
    en: "The last step leads into the sky. Raindrops blur the border between worlds.",
    es: "El último peldaño da al cielo. La lluvia desdibuja la frontera entre mundos.",
    de: "Die letzte Stufe führt in den Himmel. Regen verwischt die Grenze zwischen den Welten.",
    fr: "La dernière marche débouche sur le ciel. La pluie brouille la frontière entre les mondes.",
    zh: "最后一级台阶通往天空。雨滴模糊了两界的边界。",
    jp: "最後の一段は空へ続く。雨粒が世界の境をぼかす。",
  },
  source: {
    collection: "glasswater",
    origin: "mythos-original",
  },
  lineage: "none",
  printedKeywords: [],
  force: null,
  rarity: "courtier",
  kind: "talisman",
  cost: 2,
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
          kind: "generate-gold",
          amount: 1,
          restrictedKindFlags: ["Weapon"],
        },
        {
          kind: "generate-gold",
          amount: 1,
          restrictedKindFlags: ["Totem"],
        },
      ],
    },
  ],
  abilityFamilies: ["draw", "generate-resource"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
