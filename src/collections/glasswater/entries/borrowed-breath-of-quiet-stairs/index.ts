import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "091",
  name: {
    en: "Borrowed Breath of Quiet Stairs",
    es: "Aliento prestado de Gradas Mudas",
    de: "Geborgter Atem von Stillstiege",
    fr: "Souffle emprunté de Marche-Muette",
    zh: "静阶的借息术",
    jp: "静寂の階の借りた息",
  },
  flavor: {
    en: "The last step leads into the sky. Two hearts share one breath.",
    es: "El último peldaño da al cielo. Dos corazones comparten un aliento.",
    de: "Die letzte Stufe führt in den Himmel. Zwei Herzen teilen einen Atemzug.",
    fr: "La dernière marche débouche sur le ciel. Deux cœurs partagent un souffle.",
    zh: "最后一级台阶通往天空。两颗心共用一口气。",
    jp: "最後の一段は空へ続く。二つの心臓が一息を分け合う。",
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
  cost: 3,
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "draw",
          amount: 3,
          fromZones: "castle",
        },
        {
          kind: "generate-gold",
          amount: 2,
          restrictedKindFlags: ["Weapon"],
        },
      ],
    },
  ],
  abilityFamilies: ["draw", "generate-resource"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
