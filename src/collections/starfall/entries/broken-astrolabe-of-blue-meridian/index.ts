import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "064",
  name: {
    en: "Broken Astrolabe of Blue Meridian",
    es: "Astrolabio roto de Meridiano Azul",
    de: "Zerbrochenes Astrolabium von Blaumeridian",
    fr: "Astrolabe brisé de Méridien Bleu",
    zh: "蓝子午线的破碎星盘",
    jp: "青の子午線の壊れた星盤",
  },
  flavor: {
    en: "A cobalt line divides the ruins. One ring still turns by itself.",
    es: "Una línea de cobalto divide las ruinas. Un anillo todavía gira solo.",
    de: "Eine kobaltblaue Linie teilt die Ruinen. Ein Ring dreht sich noch von selbst.",
    fr: "Un trait bleu cobalt divise les ruines. Un anneau tourne encore tout seul.",
    zh: "一道钴蓝色的线横贯废墟。仍有一圈铜环自行转动。",
    jp: "瑠璃色の線が廃墟を二分する。一つの環だけが今もひとりでに回る。",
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
      ],
      usesPerTurn: 1,
    },
  ],
  abilityFamilies: ["generate-resource", "damage-or-reflection"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
