import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "046",
  name: {
    en: "Homeward Call of Silverwake",
    es: "Llamado del hogar de Surcoplata",
    de: "Heimatruf von Silberwasser",
    fr: "Appel du foyer de Sillage-d’Argent",
    zh: "银波湾的归家咒",
    jp: "銀波の入江の帰郷の呼び声",
  },
  flavor: {
    en: "Oars write silver across the dark. A familiar whistle crosses the water.",
    es: "Los remos trazan plata en la oscuridad. Un silbido familiar cruza el agua.",
    de: "Ruder zeichnen Silber ins Dunkel. Ein vertrauter Pfiff klingt übers Wasser.",
    fr: "Les rames tracent des traits d’argent dans le noir. Un sifflement familier traverse les eaux.",
    zh: "船桨在夜色里划出银痕。熟悉的口哨声掠过水面。",
    jp: "櫂が闇に銀の筋を引く。懐かしい口笛が水面を渡る。",
  },
  source: {
    collection: "glasswater",
    origin: "mythos-original",
  },
  lineage: "none",
  printedKeywords: [],
  force: null,
  rarity: "royal",
  kind: "talisman",
  cost: 3,
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "mill-opponent",
          amount: 2,
        },
        {
          kind: "draw",
          amount: 2,
          fromZones: "castle",
        },
      ],
    },
  ],
  abilityFamilies: ["damage-or-reflection", "draw"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
