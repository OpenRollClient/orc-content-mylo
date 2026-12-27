import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "147",
  name: {
    en: "Dainone Sidhe",
    es: "Dainone Sidhe",
  },
  kind: "ally",
  lineage: "challenger",
  rarity: "vassal",
  cost: 4,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Mientras Dainone Sidhe esté en tu Línea de Defensa, sólo una vez por turno, puedes pagar el coste de un Tótem para destruirlo.",
  flavorText:
    "Los Elfos Blancos son seres de paz y de luz, sus poderes están concentrados en la curación y la naturaleza.",
  behavior: [
    {
      trigger: "activate",
      goldCost: 0,
      operations: [
        {
          kind: "destroy",
          amount: 1,
          target: {
            side: "any",
            area: "single",
            lineage: "none",
            flags: [],
            zones: ["Support"],
            kindFlags: ["Totem"],
          },
        },
      ],
      usesPerTurn: 1,
      activationCosts: [
        {
          kind: "pay-target-cost",
          amount: 0,
        },
      ],
      condition: {
        kind: "source-in-defense",
      },
    },
  ],
  source: {
    recordId: 9004,
    torSlug: "dainone_sidhe",
    catalogueName: "dainone sidhe",
  },
} satisfies IMyloCardEntry;
