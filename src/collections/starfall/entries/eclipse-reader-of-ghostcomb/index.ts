import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "134",
  name: {
    en: "Eclipse Reader of Ghostcomb",
    es: "Intérprete de eclipses de Cresta Fantasma",
    de: "Finsternisdeuterin von Geisterkamm",
    fr: "Devineresse des éclipses de Crête Fantôme",
    zh: "幽灵岭的蚀象占师",
    jp: "幻の尾根の蝕読み",
  },
  flavor: {
    en: "Wind whistles through a row of empty towers. She reads the future in the rim of light.",
    es: "El viento silba entre torres vacías. Lee el porvenir en el borde de luz.",
    de: "Der Wind pfeift durch leere Türme. Sie liest die Zukunft im Lichtsaum.",
    fr: "Le vent siffle entre les tours désertes. Elle lit l’avenir dans le liseré de lumière.",
    zh: "风穿过一排空塔，发出长啸。她从一圈微光中读出未来。",
    jp: "無人の塔の間で風がうなる。光の縁から未来を読み取る。",
  },
  source: {
    collection: "starfall",
    origin: "mythos-original",
  },
  lineage: "titan",
  printedKeywords: [],
  force: 2,
  rarity: "vassal",
  kind: "ally",
  cost: 3,
  behavior: [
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
  abilityFamilies: ["damage-or-reflection"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
