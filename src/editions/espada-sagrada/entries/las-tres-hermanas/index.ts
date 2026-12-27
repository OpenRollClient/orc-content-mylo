import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "036",
  name: {
    en: "The Three Sisters",
    es: "Las Tres Hermanas",
  },
  kind: "ally",
  lineage: "faerie",
  rarity: "royal",
  cost: 3,
  force: 1,
  printedKeywords: [],
  abilityFamilies: ["resource-cost", "move-or-reorder"],
  abilityNotes: [
    "In the Talisman war, once per turn optionally pay 2 Gold to return an Ally in play to hand.",
  ],
  abilityTextEs:
    "En guerra de Talismanes y una vez por turno, puedes pagar 2 de oro para que un aliado en juego vuelva a la mano.",
  flavorText:
    "Ellas conocen el futuro, el pasado y ven todo aquello que está en tu mente. Si estás frente a ellas, canta una canción sincera y nunca mientas.",
  behavior: [
    {
      trigger: "activate",
      goldCost: 2,
      operations: [
        {
          kind: "move-card",
          amount: 1,
          target: {
            side: "any",
            area: "single",
            lineage: "none",
            flags: [],
          },
          fromZones: ["InPlay"],
          toZone: "hand",
        },
      ],
      usesPerTurn: 1,
      optional: 1,
      condition: {
        kind: "during-combat",
      },
    },
  ],
  source: {
    recordId: 1312,
    torSlug: "las-tres-hermanas",
    catalogueName: "las tres hermanas",
    unityArtworkId: 436,
  },
} satisfies IMyloCardEntry;
