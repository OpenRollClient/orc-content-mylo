import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "110",
  name: {
    en: "Homeward Call of Saltvault",
    es: "Llamado del hogar de Bóvedasal",
    de: "Heimatruf von Salzgewölbe",
    fr: "Appel du foyer de Voûte-Saline",
    zh: "盐窖的归家咒",
    jp: "塩の蔵の帰郷の呼び声",
  },
  flavor: {
    en: "Names bloom in salt on the walls. A familiar whistle crosses the water.",
    es: "Brotan nombres de sal en los muros. Un silbido familiar cruza el agua.",
    de: "An den Wänden blühen Namen aus Salz. Ein vertrauter Pfiff klingt übers Wasser.",
    fr: "Des noms de sel fleurissent sur les murs. Un sifflement familier traverse les eaux.",
    zh: "盐花在墙上结成一个个名字。熟悉的口哨声掠过水面。",
    jp: "壁に塩が浮き、人の名を描く。懐かしい口笛が水面を渡る。",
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
          kind: "draw",
          amount: 1,
          fromZones: "castle",
        },
        {
          kind: "mill-opponent",
          amount: 2,
        },
        {
          kind: "generate-gold",
          amount: 1,
          restrictedKindFlags: ["Totem"],
        },
      ],
    },
  ],
  abilityFamilies: ["draw", "damage-or-reflection", "generate-resource"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
