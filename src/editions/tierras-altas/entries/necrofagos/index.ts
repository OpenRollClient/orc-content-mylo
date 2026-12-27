import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "293",
  name: {
    en: "Necrofagos",
    es: "Necrofagos",
  },
  kind: "ally",
  lineage: "shadow",
  rarity: "courtier",
  cost: 3,
  force: 1,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Si Necrófagos hace daño al Mazo Castillo oponente, puedes destruir un Aliado en juego.",
  flavorText:
    "El ejército de las sombras no se detuvo en la gran muralla, siguió hasta el sur, donde atacó a los gigantes guerreros de Bales.",
  behavior: [
    {
      trigger: "self-deals-castle-damage",
      goldCost: 0,
      operations: [
        {
          kind: "destroy",
          amount: 1,
          select: 1,
          target: {
            side: "any",
            area: "single",
            flags: [],
            lineage: "none",
            kindFlags: ["Ally"],
          },
          optional: 1,
        },
      ],
    },
  ],
  source: {
    recordId: 9150,
    torSlug: "necrofagos",
    catalogueName: "necrofagos",
  },
} satisfies IMyloCardEntry;
