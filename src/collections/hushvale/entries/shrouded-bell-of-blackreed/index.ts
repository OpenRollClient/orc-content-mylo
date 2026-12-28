import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "128",
  name: {
    en: "Shrouded Bell of Blackreed",
    es: "Campana velada de Junconegro",
    de: "Verhüllte Glocke von Schwarzried",
    fr: "Cloche voilée de Roseau-Noir",
    zh: "墨苇滩的覆毡钟",
    jp: "黒葦原のフェルト包みの鐘",
  },
  flavor: {
    en: "The wind still plays the outlawed flutes. A hundred hands have worn the felt thin.",
    es: "El viento aún toca las flautas prohibidas. Cien manos han gastado el fieltro.",
    de: "Der Wind spielt noch immer die verbotenen Flöten. Hundert Hände haben den Filz dünn gerieben.",
    fr: "Le vent joue encore des flûtes interdites. Cent mains ont usé le feutre.",
    zh: "风还在吹那些被禁的笛子。百双手把毛毡摸薄了。",
    jp: "風は今も禁じられた笛を吹く。百人の手に撫でられ、フェルトは薄くなった。",
  },
  source: {
    collection: "hushvale",
    origin: "mythos-original",
  },
  lineage: "none",
  printedKeywords: [],
  force: null,
  rarity: "courtier",
  kind: "totem",
  cost: 3,
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "generate-gold",
          amount: 1,
          restrictedKindFlags: ["Ally"],
        },
      ],
    },
    {
      trigger: "activate",
      goldCost: 2,
      operations: [
        {
          kind: "mill-opponent",
          amount: 2,
        },
      ],
      usesPerTurn: 1,
    },
  ],
  abilityFamilies: ["generate-resource", "damage-or-reflection"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
