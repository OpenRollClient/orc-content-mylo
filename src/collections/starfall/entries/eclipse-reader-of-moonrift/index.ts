import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "086",
  name: {
    en: "Eclipse Reader of Moonrift",
    es: "Intérprete de eclipses de Grietaluna",
    de: "Finsternisdeuterin von Mondspalt",
    fr: "Devineresse des éclipses de Faille-Lune",
    zh: "月隙峡的蚀象占师",
    jp: "月裂きの峡谷の蝕読み",
  },
  flavor: {
    en: "Half a dome hangs over the ravine. She reads the future in the rim of light.",
    es: "Media cúpula cuelga sobre el barranco. Lee el porvenir en el borde de luz.",
    de: "Eine halbe Kuppel hängt über der Schlucht. Sie liest die Zukunft im Lichtsaum.",
    fr: "Une demi-coupole surplombe le ravin. Elle lit l’avenir dans le liseré de lumière.",
    zh: "半座穹顶悬在深谷上方。她从一圈微光中读出未来。",
    jp: "谷の上に半壊した丸屋根が張り出す。光の縁から未来を読み取る。",
  },
  source: {
    collection: "starfall",
    origin: "mythos-original",
  },
  lineage: "titan",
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
