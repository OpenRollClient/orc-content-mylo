import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "144",
  name: {
    en: "Valle de las Reinas",
    es: "Valle de las Reinas",
  },
  kind: "totem",
  lineage: "none",
  rarity: "courtier",
  cost: 5,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En tu Fase de Vigilia, sólo una vez por turno, puedes pagar 3 Oros para que tu oponente descarte una carta de su Mano.",
  flavorText:
    "Murió en otoño, cuando el aire es seco y vibrante, cargado de áspera electricidad estática que inflama el cuerpo bajo la ropa liviana. La carne despierta, siente los barrotes de su prisión. De noche una reina borracha camina, sembrando los fragmentos de una canción como si fueran pétalos.",
  behavior: [
    {
      trigger: "activate",
      goldCost: 3,
      operations: [
        {
          kind: "discard-cards",
          amount: 1,
          target: {
            side: "opposing",
            area: "single",
            lineage: "none",
            flags: [],
            zones: ["Hand"],
            kindFlags: ["Any"],
          },
        },
      ],
      usesPerTurn: 1,
      condition: {
        kind: "during-vigil",
      },
    },
  ],
  source: {
    recordId: 1892,
    torSlug: "valle-de-las-reinas",
    catalogueName: "valle de las reinas",
  },
} satisfies IMyloCardEntry;
