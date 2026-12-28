import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "221",
  name: {
    en: "Ofrenda a los Dioses",
    es: "Ofrenda a los Dioses",
  },
  kind: "gold",
  lineage: "none",
  rarity: "royal",
  cost: 0,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Si Ofrenda a los Dioses está en tu Reserva, todos tus Aliados de raza Olímpico ganan 1 a la fuerza.",
  flavorText:
    "Los dioses no sonríen a los egoístas, entrega tu corazón, entrega tu alma.",
  goldValue: 1,
  rules: {
    flags: ["ActiveGold"],
    forceModifiers: [
      {
        condition: "own-lineage",
        flags: ["SourceInReserve"],
        amount: 1,
        lineage: "olympian",
      },
    ],
  },
  source: {
    recordId: 1733,
    torSlug: "ofrenda-a-los-dioses",
    catalogueName: "ofrenda a los dioses",
  },
} satisfies IMyloCardEntry;
