import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "270",
  name: {
    en: "Totem del Leon",
    es: "Totem del Leon",
  },
  kind: "totem",
  lineage: "none",
  rarity: "royal",
  cost: 4,
  force: null,
  printedKeywords: ["Errante"],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En tu Fase de Vigilia,, sólo una vez por turno, tu oponente bota 2 cartas de su Mazo Castillo. Sólo puedes tener 1 Tótem del León en juego.",
  flavorText:
    "Bajó de las nubes y nos entregó los dones de la virtud, la pureza y el valor.",
  rules: {
    flags: ["Errante"],
  },
  behavior: [
    {
      trigger: "activate",
      goldCost: 0,
      operations: [
        {
          kind: "mill-opponent",
          amount: 2,
        },
      ],
      usesPerTurn: 1,
    },
  ],
  source: {
    recordId: 9127,
    torSlug: "totem_del_leon",
    catalogueName: "totem del leon",
  },
} satisfies IMyloCardEntry;
