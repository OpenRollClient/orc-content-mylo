import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "144",
  name: {
    en: "Broken Astrolabe of Ghostcomb",
    es: "Astrolabio roto de Cresta Fantasma",
    de: "Zerbrochenes Astrolabium von Geisterkamm",
    fr: "Astrolabe brisé de Crête Fantôme",
    zh: "幽灵岭的破碎星盘",
    jp: "幻の尾根の壊れた星盤",
  },
  flavor: {
    en: "Wind whistles through a row of empty towers. One ring still turns by itself.",
    es: "El viento silba entre torres vacías. Un anillo todavía gira solo.",
    de: "Der Wind pfeift durch leere Türme. Ein Ring dreht sich noch von selbst.",
    fr: "Le vent siffle entre les tours désertes. Un anneau tourne encore tout seul.",
    zh: "风穿过一排空塔，发出长啸。仍有一圈铜环自行转动。",
    jp: "無人の塔の間で風がうなる。一つの環だけが今もひとりでに回る。",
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
  cost: 3,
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
      goldCost: 2,
      operations: [
        {
          kind: "mill-opponent",
          amount: 2,
        },
      ],
      usesPerTurn: 1,
    },
  ],
  abilityFamilies: ["generate-resource", "damage-or-reflection"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
