import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "118",
  name: {
    en: "Eclipse Reader of Vesper Quay",
    es: "Intérprete de eclipses de Muelle Vespertino",
    de: "Finsternisdeuterin von Abendkai",
    fr: "Devineresse des éclipses de Quai du Soir",
    zh: "暮光码头的蚀象占师",
    jp: "夕暮れの埠頭の蝕読み",
  },
  flavor: {
    en: "The last ships dock above the clouds. She reads the future in the rim of light.",
    es: "Las últimas naves atracan sobre las nubes. Lee el porvenir en el borde de luz.",
    de: "Die letzten Schiffe legen über den Wolken an. Sie liest die Zukunft im Lichtsaum.",
    fr: "Les derniers navires accostent au-dessus des nuages. Elle lit l’avenir dans le liseré de lumière.",
    zh: "末班船停靠在云层之上。她从一圈微光中读出未来。",
    jp: "最終便は雲の上に着く。光の縁から未来を読み取る。",
  },
  source: {
    collection: "starfall",
    origin: "mythos-original",
  },
  lineage: "eternal",
  printedKeywords: [],
  force: 1,
  rarity: "vassal",
  kind: "ally",
  cost: 2,
  behavior: [
    {
      trigger: "activate",
      goldCost: 1,
      operations: [
        {
          kind: "draw",
          amount: 1,
          fromZones: "castle",
        },
      ],
      usesPerTurn: 1,
    },
  ],
  abilityFamilies: ["draw"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
