import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "032",
  name: {
    en: "Broken Astrolabe of Nightwell",
    es: "Astrolabio roto de Pozonoche",
    de: "Zerbrochenes Astrolabium von Nachtbrunn",
    fr: "Astrolabe brisé de Puits-de-Nuit",
    zh: "夜井的破碎星盘",
    jp: "夜の井戸の壊れた星盤",
  },
  flavor: {
    en: "Stars shine in the well at noon. One ring still turns by itself.",
    es: "Las estrellas brillan en el pozo a mediodía. Un anillo todavía gira solo.",
    de: "Mittags leuchten Sterne im Brunnen. Ein Ring dreht sich noch von selbst.",
    fr: "À midi, des étoiles brillent dans le puits. Un anneau tourne encore tout seul.",
    zh: "正午，井中仍有星光。仍有一圈铜环自行转动。",
    jp: "真昼でも井戸の中に星が光る。一つの環だけが今もひとりでに回る。",
  },
  source: {
    collection: "starfall",
    origin: "mythos-original",
  },
  lineage: "none",
  printedKeywords: [],
  force: null,
  rarity: "courtier",
  kind: "totem",
  cost: 2,
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "generate-gold",
          amount: 1,
          restrictedKindFlags: ["Weapon"],
        },
      ],
    },
    {
      trigger: "activate",
      goldCost: 1,
      operations: [
        {
          kind: "mill-opponent",
          amount: 1,
        },
        {
          kind: "draw",
          amount: 1,
          fromZones: "castle",
        },
      ],
      usesPerTurn: 1,
    },
  ],
  abilityFamilies: ["generate-resource", "damage-or-reflection", "draw"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
