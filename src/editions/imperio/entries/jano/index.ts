import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "005",
  name: {
    en: "Jano",
    es: "Jano",
  },
  kind: "ally",
  lineage: "olympian",
  rarity: "royal",
  cost: 3,
  force: 3,
  printedKeywords: [],
  abilityFamilies: ["generate-resource", "move-or-reorder"],
  abilityNotes: [
    "Leyendas PB 4.0. Once per Vigil generate one Gold for Allies or Totems. On leaving play you may return an opposing non-Gold to hand.",
  ],
  abilityTextEs:
    "El turno que Jano entra en juego, genera 2 Oros. Cuando Jano sale del juego, puedes subir un Oro oponente a su mano.",
  flavorText: "Dos son sus rostros, de ellos dependemos los hombres.",
  behavior: [
    {
      trigger: "activate",
      goldCost: 0,
      usesPerTurn: 1,
      condition: { kind: "during-vigil" },
      operations: [
        {
          kind: "generate-gold",
          amount: 1,
          goldMode: "virtual-pool",
          duration: "turn",
          restrictedKindFlags: ["Ally", "Totem"],
        },
      ],
    },
    {
      trigger: "leave",
      goldCost: 0,
      operations: [
        {
          kind: "move-card",
          amount: 1,
          select: 1,
          optional: 1,
          target: {
            side: "opposing",
            area: "single",
            lineage: "none",
            flags: ["AnyNonGold"],
            kindFlags: ["AnyNonGold"],
          },
          fromZones: ["InPlay"],
          toZone: "hand",
        },
      ],
    },
  ],
  source: {
    recordId: 8798,
    torSlug: "jano",
    catalogueName: "jano",
  },
} satisfies IMyloCardEntry;
