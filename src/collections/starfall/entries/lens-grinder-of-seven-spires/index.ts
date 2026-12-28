import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "164",
  name: {
    en: "Lens Grinder of Seven Spires",
    es: "Pulidora de lentes de Siete Agujas",
    de: "Linsenschleiferin von Siebenspitz",
    fr: "Polisseuse de lentilles de Sept-Flèches",
    zh: "七尖塔的磨镜师",
    jp: "七つの尖塔のレンズ磨き職人",
  },
  flavor: {
    en: "Only six shadows cross the plaza. She polishes glass with powdered stardust.",
    es: "Solo seis sombras cruzan la plaza. Pule el vidrio con polvo de estrellas.",
    de: "Nur sechs Schatten wandern über den Platz. Sie poliert Glas mit Sternenstaub.",
    fr: "Six ombres seulement traversent la place. Elle polit le verre à la poussière d’étoiles.",
    zh: "广场上只掠过六道影子。她用星尘打磨玻璃。",
    jp: "広場を横切る影は六つしかない。星屑の粉で硝子を磨く。",
  },
  source: {
    collection: "starfall",
    origin: "mythos-original",
  },
  lineage: "titan",
  printedKeywords: ["Fury"],
  force: 1,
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
