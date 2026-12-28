import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "160",
  name: {
    en: "Broken Astrolabe of Dawnscar",
    es: "Astrolabio roto de Cicatriz del Alba",
    de: "Zerbrochenes Astrolabium von Morgennarbe",
    fr: "Astrolabe brisé de Cicatrice du Jour",
    zh: "晓痕谷的破碎星盘",
    jp: "暁の傷跡の壊れた星盤",
  },
  flavor: {
    en: "The crater still glows before sunrise. One ring still turns by itself.",
    es: "El cráter aún brilla antes del amanecer. Un anillo todavía gira solo.",
    de: "Vor Sonnenaufgang glüht der Krater noch immer. Ein Ring dreht sich noch von selbst.",
    fr: "Le cratère luit encore avant l’aube. Un anneau tourne encore tout seul.",
    zh: "日出前，陨坑仍泛着微光。仍有一圈铜环自行转动。",
    jp: "日の出前には今も隕石孔が光る。一つの環だけが今もひとりでに回る。",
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
          kind: "mill-self",
          amount: 1,
        },
        {
          kind: "mill-opponent",
          amount: 2,
        },
      ],
      usesPerTurn: 1,
    },
  ],
  abilityFamilies: ["generate-resource", "mill", "damage-or-reflection"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
