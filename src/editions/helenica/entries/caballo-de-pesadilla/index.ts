import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "205",
  name: {
    en: "Caballo de Pesadilla",
    es: "Caballo de Pesadilla",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "vassal",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Hasta el final del turno, juega Caballo de Pesadilla para cancelar todos los modificadores de fuerza.",
  flavorText:
    "Los Caballos de Pesadilla vuelan sobre los cielos infernales, como cometas liberando su ira.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "apply-aura",
          amount: 1,
          aura: {
            side: "any",
            kindFlags: ["Ally"],
            ignoreForce: 1,
          },
          duration: "turn",
        },
      ],
    },
  ],
  source: {
    recordId: 1717,
    torSlug: "caballo-de-pesadilla",
    catalogueName: "caballo de pesadilla",
  },
} satisfies IMyloCardEntry;
