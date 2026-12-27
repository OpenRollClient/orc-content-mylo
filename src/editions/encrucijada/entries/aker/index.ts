import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "251",
  name: {
    en: "Aker",
    es: "Aker",
  },
  kind: "ally",
  lineage: "eternal",
  rarity: "royal",
  cost: 5,
  force: 2,
  printedKeywords: ["Unique"],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Única. En tu Fase de Vigilia, sólo una vez por turno, puedes pagar 3 Oros para copiar la habilidad de un Aliado en juego hasta la Fase Final.",
  flavorText:
    "El dios del más allá tiene un secreto, sólo los seres infernales verán su rostro. El mismo Anubis tendrá miedo de preguntarlo, pero la verdad es que el punto más oscuro del averno sigue siendo el amor.",
  rules: {
    flags: ["Unique"],
  },
  behavior: [
    {
      trigger: "activate",
      goldCost: 3,
      operations: [
        {
          kind: "copy-card",
          amount: 1,
          target: {
            side: "any",
            area: "single",
            lineage: "none",
            flags: ["ExcludeSelf"],
          },
          duration: "turn",
        },
      ],
      usesPerTurn: 1,
      optional: 1,
      condition: {
        kind: "during-vigil",
      },
    },
  ],
  source: {
    recordId: 9238,
    torSlug: "aker",
    catalogueName: "aker",
  },
} satisfies IMyloCardEntry;
