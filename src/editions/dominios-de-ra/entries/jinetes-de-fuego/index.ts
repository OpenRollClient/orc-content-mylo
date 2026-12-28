import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "053",
  name: {
    en: "Jinetes de Fuego",
    es: "Jinetes de Fuego",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "royal",
  cost: 2,
  force: null,
  printedKeywords: ["Exhume"],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Jinetes de Fuego no puede ser anulado. Tu oponente bota tres cartas de su Mazo Castillo. Puedes jugar esta carta si está en tu Cementerio, si lo haces debes desterrarla.",
  flavorText:
    "Quemaremos tu carne, hermano, quemaremos tu hogar, tu templo. Apophis asi lo ha ordenado mi alma le pertenece!.",
  rules: {
    protectionFlags: ["CannotBeCountered"],
    flags: ["Exhume"],
  },
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "mill-opponent",
          amount: 3,
        },
      ],
    },
  ],
  source: {
    recordId: 1801,
    torSlug: "jinetes-de-fuego",
    catalogueName: "jinetes de fuego",
  },
} satisfies IMyloCardEntry;
