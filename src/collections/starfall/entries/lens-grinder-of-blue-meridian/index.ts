import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "052",
  name: {
    en: "Lens Grinder of Blue Meridian",
    es: "Pulidora de lentes de Meridiano Azul",
    de: "Linsenschleiferin von Blaumeridian",
    fr: "Polisseuse de lentilles de Méridien Bleu",
    zh: "蓝子午线的磨镜师",
    jp: "青の子午線のレンズ磨き職人",
  },
  flavor: {
    en: "A cobalt line divides the ruins. She polishes glass with powdered stardust.",
    es: "Una línea de cobalto divide las ruinas. Pule el vidrio con polvo de estrellas.",
    de: "Eine kobaltblaue Linie teilt die Ruinen. Sie poliert Glas mit Sternenstaub.",
    fr: "Un trait bleu cobalt divise les ruines. Elle polit le verre à la poussière d’étoiles.",
    zh: "一道钴蓝色的线横贯废墟。她用星尘打磨玻璃。",
    jp: "瑠璃色の線が廃墟を二分する。星屑の粉で硝子を磨く。",
  },
  source: {
    collection: "starfall",
    origin: "mythos-original",
  },
  lineage: "eternal",
  printedKeywords: [],
  force: 1,
  rarity: "courtier",
  kind: "ally",
  cost: 2,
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
  ],
  abilityFamilies: ["modify-force"],
  abilityNotes: [],
  rules: {
    forceModifiers: [
      {
        condition: "self-with-weapon",
        amount: 1,
        lineage: "none",
      },
    ],
  },
} satisfies IMythosOriginalEntry;
