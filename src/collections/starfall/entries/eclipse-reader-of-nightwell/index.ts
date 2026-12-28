import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "022",
  name: {
    en: "Eclipse Reader of Nightwell",
    es: "Intérprete de eclipses de Pozonoche",
    de: "Finsternisdeuterin von Nachtbrunn",
    fr: "Devineresse des éclipses de Puits-de-Nuit",
    zh: "夜井的蚀象占师",
    jp: "夜の井戸の蝕読み",
  },
  flavor: {
    en: "Stars shine in the well at noon. She reads the future in the rim of light.",
    es: "Las estrellas brillan en el pozo a mediodía. Lee el porvenir en el borde de luz.",
    de: "Mittags leuchten Sterne im Brunnen. Sie liest die Zukunft im Lichtsaum.",
    fr: "À midi, des étoiles brillent dans le puits. Elle lit l’avenir dans le liseré de lumière.",
    zh: "正午，井中仍有星光。她从一圈微光中读出未来。",
    jp: "真昼でも井戸の中に星が光る。光の縁から未来を読み取る。",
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
          kind: "mill-self",
          amount: 1,
        },
        {
          kind: "draw",
          amount: 2,
          fromZones: "castle",
        },
      ],
      usesPerTurn: 1,
    },
  ],
  abilityFamilies: ["mill", "draw"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
