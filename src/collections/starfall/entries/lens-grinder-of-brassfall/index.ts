import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "100",
  name: {
    en: "Lens Grinder of Brassfall",
    es: "Pulidora de lentes de Salto de Latón",
    de: "Linsenschleiferin von Messingfall",
    fr: "Polisseuse de lentilles de Chute-de-Laiton",
    zh: "黄铜瀑的磨镜师",
    jp: "真鍮の滝のレンズ磨き職人",
  },
  flavor: {
    en: "Broken clockwork clogs the waterfall. She polishes glass with powdered stardust.",
    es: "Engranajes rotos atascan la cascada. Pule el vidrio con polvo de estrellas.",
    de: "Zerbrochene Zahnräder stauen den Wasserfall. Sie poliert Glas mit Sternenstaub.",
    fr: "Des rouages brisés obstruent la cascade. Elle polit le verre à la poussière d’étoiles.",
    zh: "破碎的齿轮堵住了瀑布。她用星尘打磨玻璃。",
    jp: "壊れた歯車が滝の流れをせき止める。星屑の粉で硝子を磨く。",
  },
  source: {
    collection: "starfall",
    origin: "mythos-original",
  },
  lineage: "eternal",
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
          kind: "increase-own-force",
          amount: 1,
          duration: "turn",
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
  abilityFamilies: ["modify-force", "attack-or-block", "damage-or-reflection"],
  abilityNotes: [],
  rules: {
    flags: ["AttackOnEntry"],
  },
} satisfies IMythosOriginalEntry;
