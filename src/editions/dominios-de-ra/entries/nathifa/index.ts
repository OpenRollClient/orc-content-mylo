import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "176",
  name: {
    en: "Nathifa",
    es: "Nathifa",
  },
  kind: "ally",
  lineage: "priest",
  rarity: "vassal",
  cost: 4,
  force: 3,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En tu Fase de Vigilia, sólo una vez por turno, puedes pagar 3 Oros para activar la Habilidad de uno de tus Tótem sin pagar su coste.",
  flavorText:
    "La pureza habita en el palacio imperial, será sacerdotisa de Isis, pero antes debe madurar. Aunque todos esperamos que nunca pierda esa risa cristalina y esa visión cálida.",
  behavior: [
    {
      trigger: "activate",
      goldCost: 3,
      operations: [
        {
          kind: "invoke-ability",
          amount: 1,
          target: {
            side: "own",
            area: "single",
            flags: [],
            lineage: "none",
            kindFlags: ["Totem"],
            zones: ["Support"],
          },
          select: 1,
          freePlay: 1,
          invokeTrigger: "activate",
        },
      ],
      condition: {
        kind: "during-vigil",
      },
      usesPerTurn: 1,
    },
  ],
  source: {
    recordId: 1924,
    torSlug: "nathifa",
    catalogueName: "nathifa",
  },
} satisfies IMyloCardEntry;
