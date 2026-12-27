import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "207",
  name: {
    en: "Arco de Satis",
    es: "Arco de Satis",
  },
  kind: "weapon",
  lineage: "none",
  rarity: "vassal",
  cost: 2,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Si el portador de Arco de Satis es declarado bloqueador, tu oponente debe botar 2 cartas de su Mazo Castillo.",
  flavorText:
    "¡Dispara, diosa! ¡El mundo necesita tu fuerza para seguir con su impulso vital!.",
  behavior: [
    {
      trigger: "block",
      goldCost: 0,
      operations: [
        {
          kind: "mill-opponent",
          amount: 2,
        },
      ],
    },
  ],
  source: {
    recordId: 1955,
    torSlug: "arco-de-satis",
    catalogueName: "arco de satis",
  },
} satisfies IMyloCardEntry;
