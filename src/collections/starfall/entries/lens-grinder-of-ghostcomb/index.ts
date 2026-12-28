import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "132",
  name: {
    en: "Lens Grinder of Ghostcomb",
    es: "Pulidora de lentes de Cresta Fantasma",
    de: "Linsenschleiferin von Geisterkamm",
    fr: "Polisseuse de lentilles de Crête Fantôme",
    zh: "幽灵岭的磨镜师",
    jp: "幻の尾根のレンズ磨き職人",
  },
  flavor: {
    en: "Wind whistles through a row of empty towers. She polishes glass with powdered stardust.",
    es: "El viento silba entre torres vacías. Pule el vidrio con polvo de estrellas.",
    de: "Der Wind pfeift durch leere Türme. Sie poliert Glas mit Sternenstaub.",
    fr: "Le vent siffle entre les tours désertes. Elle polit le verre à la poussière d’étoiles.",
    zh: "风穿过一排空塔，发出长啸。她用星尘打磨玻璃。",
    jp: "無人の塔の間で風がうなる。星屑の粉で硝子を磨く。",
  },
  source: {
    collection: "starfall",
    origin: "mythos-original",
  },
  lineage: "hero",
  printedKeywords: ["Fury"],
  force: 2,
  rarity: "courtier",
  kind: "ally",
  cost: 3,
  behavior: [
    {
      trigger: "attack",
      goldCost: 0,
      operations: [
        {
          kind: "mill-opponent",
          amount: 1,
        },
      ],
    },
    {
      trigger: "destroyed",
      goldCost: 0,
      operations: [
        {
          kind: "mill-opponent",
          amount: 1,
        },
      ],
    },
  ],
  abilityFamilies: ["attack-or-block", "damage-or-reflection"],
  abilityNotes: [],
  rules: {
    flags: ["AttackOnEntry"],
  },
} satisfies IMythosOriginalEntry;
