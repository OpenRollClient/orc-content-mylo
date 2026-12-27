import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "014",
  name: {
    en: "Mananaun",
    es: "Mananaun",
  },
  kind: "ally",
  lineage: "challenger",
  rarity: "royal",
  cost: 5,
  force: 4,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En respuesta a que Mananaun sea declarado atacante, puedes pagar su coste para que duplique su fuerza.",
  flavorText:
    "El Rey de los mares es quizás el dios más poderoso, Tier-Na-Oge es su dominio y desde ahí confieza sus viajes.",
  behavior: [
    {
      trigger: "attack",
      goldCost: 5,
      operations: [
        {
          kind: "increase-own-force",
          amount: 1,
          duration: "turn",
          dynamicAmount: "self-force",
        },
      ],
      optional: 1,
    },
  ],
  source: {
    recordId: 8871,
    torSlug: "mananaun",
    catalogueName: "mananaun",
  },
} satisfies IMyloCardEntry;
