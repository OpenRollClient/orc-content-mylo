import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "034",
  name: {
    en: "Sap Physician of Plumhollow",
    es: "Médica de la savia de Ciruelabaja",
    de: "Baumsaftheilerin von Pflaumengrund",
    fr: "Guérisseuse à la sève de Valprune",
    zh: "梅谷的树液医师",
    jp: "梅の谷の樹液の薬師",
  },
  flavor: {
    en: "A single plum tree shades the market. Her patients have skin or bark.",
    es: "Un solo ciruelo da sombra al mercado. Sus pacientes tienen piel o corteza.",
    de: "Ein einziger Pflaumenbaum beschattet den Markt. Sie behandelt Haut und Rinde.",
    fr: "Un seul prunier ombrage le marché. Elle soigne les peaux et les écorces.",
    zh: "一株梅树为整座集市遮阴。她既医肌肤，也医树皮。",
    jp: "一本の梅の木が市場をすっぽり覆う。人の肌も木の皮も彼女の手で癒える。",
  },
  source: {
    collection: "rootward",
    origin: "mythos-original",
  },
  lineage: "defender",
  printedKeywords: [],
  force: 1,
  rarity: "vassal",
  kind: "ally",
  cost: 2,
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
      ],
    },
    {
      trigger: "block",
      goldCost: 0,
      operations: [
        {
          kind: "draw",
          amount: 1,
          fromZones: "castle",
        },
      ],
    },
  ],
  abilityFamilies: ["draw"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
