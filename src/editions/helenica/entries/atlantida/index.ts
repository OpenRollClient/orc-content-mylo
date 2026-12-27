import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "073",
  name: {
    en: "Atlantida",
    es: "Atlantida",
  },
  kind: "totem",
  lineage: "none",
  rarity: "royal",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Mientras Atlántida esté en juego, los Aliados oponentes pierden 1 a la fuerza.",
  flavorText: "La utopía se ha hundido en un océano profundo y oscuro.",
  rules: {
    forceModifiers: [
      {
        condition: "all-opposing-allies",
        amount: -1,
        lineage: "none",
      },
    ],
  },
  behavior: [],
  source: {
    recordId: 1585,
    torSlug: "atlantida",
    catalogueName: "atlantida",
  },
} satisfies IMyloCardEntry;
