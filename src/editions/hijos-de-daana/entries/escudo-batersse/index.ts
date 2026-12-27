import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "064",
  name: {
    en: "Escudo Batersse",
    es: "Escudo Batersse",
  },
  kind: "weapon",
  lineage: "none",
  rarity: "royal",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "El portador de Escudo Batersse gana 1 a la fuerza. Si el portador de Escudo Batersse es declarado Aliado bloqueador, duplica su fuerza.",
  flavorText:
    "Ven conmigo a la guerra escudo mío, seamos uno solo frente a este destino incierto.",
  rules: {
    forceModifiers: [
      {
        condition: "bearer",
        amount: 1,
        lineage: "none",
      },
    ],
  },
  behavior: [
    {
      trigger: "block",
      goldCost: 0,
      operations: [
        {
          kind: "increase-bearer-force",
          amount: 0,
          duration: "turn",
          dynamicAmount: "bearer-force",
        },
      ],
    },
  ],
  source: {
    recordId: 8921,
    torSlug: "escudo_batersse",
    catalogueName: "escudo batersse",
  },
} satisfies IMyloCardEntry;
