import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "072",
  name: {
    en: "Arcadia",
    es: "Arcadia",
  },
  kind: "totem",
  lineage: "none",
  rarity: "royal",
  cost: 6,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En tu Fase de Vigilia, puedes colocar hasta 2 Aliados de tu mano bajo Arcadia sin pagar su coste. Estos Aliados pueden activar sus habilidades y deben ser destruidos al finalizar tu Fase de Vigilia.",
  flavorText:
    "Una ciudad estado con luz propia, los sueños de Arcadia serán enterrados por el misterio de los años.",
  behavior: [
    {
      trigger: "activate",
      goldCost: 0,
      operations: [
        {
          kind: "store-card",
          amount: 2,
          select: 1,
          target: {
            side: "own",
            area: "single",
            flags: [],
            lineage: "none",
            kindFlags: ["Ally"],
            zones: ["Hand"],
          },
          optional: 1,
          maxCount: 2,
          activeUnderSource: 1,
          storageLimit: 2,
        },
      ],
      condition: {
        kind: "during-vigil",
      },
      unlimitedUses: 1,
    },
  ],
  source: {
    recordId: 1584,
    torSlug: "arcadia",
    catalogueName: "arcadia",
  },
} satisfies IMyloCardEntry;
