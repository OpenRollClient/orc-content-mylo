import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "088",
  name: {
    en: "Star Mapper of Quiet Stairs",
    es: "Cartógrafa estelar de Gradas Mudas",
    de: "Sternenkartografin von Stillstiege",
    fr: "Cartographe céleste de Marche-Muette",
    zh: "静阶的星图师",
    jp: "静寂の階の星図描き",
  },
  flavor: {
    en: "The last step leads into the sky. The stars below are older.",
    es: "El último peldaño da al cielo. Las estrellas de abajo son más antiguas.",
    de: "Die letzte Stufe führt in den Himmel. Die Sterne in der Tiefe sind älter.",
    fr: "La dernière marche débouche sur le ciel. Les étoiles d’en bas sont plus anciennes.",
    zh: "最后一级台阶通往天空。水下的星辰更为古老。",
    jp: "最後の一段は空へ続く。水底の星のほうが古い。",
  },
  source: {
    collection: "glasswater",
    origin: "mythos-original",
  },
  lineage: "faerie",
  printedKeywords: [],
  force: 4,
  rarity: "courtier",
  kind: "ally",
  cost: 5,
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
      ],
    },
    {
      trigger: "block",
      goldCost: 0,
      operations: [
        {
          kind: "increase-own-force",
          amount: 2,
          duration: "turn",
        },
      ],
    },
  ],
  abilityFamilies: ["draw", "modify-force"],
  abilityNotes: [],
  rules: {
    forceModifiers: [
      {
        condition: "self-if-alone",
        amount: 1,
        lineage: "none",
      },
    ],
  },
} satisfies IMythosOriginalEntry;
