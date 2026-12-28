import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "150",
  name: {
    en: "Eclipse Reader of Dawnscar",
    es: "Intérprete de eclipses de Cicatriz del Alba",
    de: "Finsternisdeuterin von Morgennarbe",
    fr: "Devineresse des éclipses de Cicatrice du Jour",
    zh: "晓痕谷的蚀象占师",
    jp: "暁の傷跡の蝕読み",
  },
  flavor: {
    en: "The crater still glows before sunrise. She reads the future in the rim of light.",
    es: "El cráter aún brilla antes del amanecer. Lee el porvenir en el borde de luz.",
    de: "Vor Sonnenaufgang glüht der Krater noch immer. Sie liest die Zukunft im Lichtsaum.",
    fr: "Le cratère luit encore avant l’aube. Elle lit l’avenir dans le liseré de lumière.",
    zh: "日出前，陨坑仍泛着微光。她从一圈微光中读出未来。",
    jp: "日の出前には今も隕石孔が光る。光の縁から未来を読み取る。",
  },
  source: {
    collection: "starfall",
    origin: "mythos-original",
  },
  lineage: "hero",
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
  abilityFamilies: ["mill", "draw", "attack-or-block"],
  abilityNotes: [],
  rules: {
    combatFlags: ["CanBlockMultiple"],
  },
} satisfies IMythosOriginalEntry;
