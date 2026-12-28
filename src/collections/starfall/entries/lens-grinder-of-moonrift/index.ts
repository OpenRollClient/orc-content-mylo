import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "084",
  name: {
    en: "Lens Grinder of Moonrift",
    es: "Pulidora de lentes de Grietaluna",
    de: "Linsenschleiferin von Mondspalt",
    fr: "Polisseuse de lentilles de Faille-Lune",
    zh: "月隙峡的磨镜师",
    jp: "月裂きの峡谷のレンズ磨き職人",
  },
  flavor: {
    en: "Half a dome hangs over the ravine. She polishes glass with powdered stardust.",
    es: "Media cúpula cuelga sobre el barranco. Pule el vidrio con polvo de estrellas.",
    de: "Eine halbe Kuppel hängt über der Schlucht. Sie poliert Glas mit Sternenstaub.",
    fr: "Une demi-coupole surplombe le ravin. Elle polit le verre à la poussière d’étoiles.",
    zh: "半座穹顶悬在深谷上方。她用星尘打磨玻璃。",
    jp: "谷の上に半壊した丸屋根が張り出す。星屑の粉で硝子を磨く。",
  },
  source: {
    collection: "starfall",
    origin: "mythos-original",
  },
  lineage: "hero",
  printedKeywords: [],
  force: 2,
  rarity: "courtier",
  kind: "ally",
  cost: 2,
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
  ],
  abilityFamilies: ["damage-or-reflection", "modify-force"],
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
