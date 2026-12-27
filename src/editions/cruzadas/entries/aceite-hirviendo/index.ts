import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "058",
  name: {
    en: "Aceite Hirviendo",
    es: "Aceite Hirviendo",
  },
  kind: "weapon",
  lineage: "none",
  rarity: "vassal",
  cost: 4,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Aceite Hirviendo sólo la puede portar un aliado oponente. Cada turno gana - 2 a la fuerza permanentemente.",
  flavorText: "Hierve enemigo mío, traeré el infierno para ti.",
  rules: {
    equipGate: {
      lineage: "none",
      side: "opposing",
    },
  },
  behavior: [
    {
      trigger: "each-end-turn",
      goldCost: 0,
      operations: [
        {
          kind: "increase-bearer-force",
          amount: -2,
          duration: "permanent",
        },
      ],
    },
  ],
  source: {
    recordId: 8787,
    torSlug: "aceite_hirviendo",
    catalogueName: "aceite hirviendo",
  },
} satisfies IMyloCardEntry;
