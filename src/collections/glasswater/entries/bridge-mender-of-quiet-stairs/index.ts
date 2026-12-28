import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "090",
  name: {
    en: "Bridge Mender of Quiet Stairs",
    es: "Reparador de puentes de Gradas Mudas",
    de: "Brückenbauer von Stillstiege",
    fr: "Raccommodeur de ponts de Marche-Muette",
    zh: "静阶的修桥匠",
    jp: "静寂の階の橋直し",
  },
  flavor: {
    en: "The last step leads into the sky. Even a single plank can reunite families.",
    es: "El último peldaño da al cielo. Basta un tablón para reunir a una familia.",
    de: "Die letzte Stufe führt in den Himmel. Ein Brett kann Familien wieder vereinen.",
    fr: "La dernière marche débouche sur le ciel. Une planche suffit parfois à réunir une famille.",
    zh: "最后一级台阶通往天空。一块木板也能让家人团聚。",
    jp: "最後の一段は空へ続く。板一枚で家族が再会することもある。",
  },
  source: {
    collection: "glasswater",
    origin: "mythos-original",
  },
  lineage: "defender",
  printedKeywords: [],
  force: 4,
  rarity: "royal",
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
      trigger: "attack",
      goldCost: 0,
      operations: [
        {
          kind: "increase-own-force",
          amount: 3,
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
        condition: "other-own-lineage",
        lineage: "defender",
        amount: 1,
      },
    ],
  },
} satisfies IMythosOriginalEntry;
