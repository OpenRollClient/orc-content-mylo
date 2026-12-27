import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "218",
  name: {
    en: "Templo de Isis",
    es: "Templo de Isis",
  },
  kind: "totem",
  lineage: "none",
  rarity: "vassal",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En Batalla Mitológica, puedes descartar una carta para que un Aliado oponente vuelva a la Línea de Defensa.",
  flavorText:
    "¿Cuál es la verdadera naturaleza de Isis?, preguntó el maestro. La misma que la de una mujer, contestó la valerosa alumna; todos los misterios del universo estaban frente a los ojos del profesor.",
  behavior: [
    {
      trigger: "activate",
      goldCost: 0,
      operations: [
        {
          kind: "regroup-card",
          amount: 1,
          target: {
            side: "opposing",
            area: "single",
            lineage: "none",
            flags: ["RequiresAttacking"],
            zones: ["Attack"],
          },
        },
      ],
      usesPerTurn: 1,
      activationCosts: [
        {
          kind: "discard-hand",
          amount: 1,
        },
      ],
      condition: {
        kind: "during-combat",
      },
    },
  ],
  source: {
    recordId: 1966,
    torSlug: "templo-de-isis",
    catalogueName: "templo de isis",
  },
} satisfies IMyloCardEntry;
