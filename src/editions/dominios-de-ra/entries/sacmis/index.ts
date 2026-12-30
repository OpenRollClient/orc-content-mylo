import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "084",
  name: {
    en: "Sacmis",
    es: "Sacmis",
  },
  kind: "ally",
  lineage: "eternal",
  rarity: "courtier",
  cost: 2,
  force: 2,
  printedKeywords: [],
  abilityFamilies: ["destroy", "mill", "resource-cost"],
  abilityNotes: [
    "Ra #192. Once per turn destroy this or another friendly Ally to mill three opposing cards.",
  ],
  abilityTextEs:
    "En tu Fase de Vigilia puedes destruir a Sacmis para que tu oponente bote 2 cartas de su Mazo Castillo.",
  flavorText:
    "Simboliza la energía destructora del sol, las llamas con que aniquilaba a los enemigos; era la terrible diosa de la guerra. Causaba espanto en este mundo y en el Más Allá, donde Seth y la horrible serpiente. Apophis sucumbían ante ella.",
  behavior: [
    {
      trigger: "activate",
      goldCost: 0,
      operations: [
        {
          kind: "destroy",
          amount: 1,
          select: 1,
          asCost: 1,
          target: { side: "own", area: "single", lineage: "none", flags: [], kindFlags: ["Ally"] },
        },
        { kind: "mill-opponent", amount: 3, requireDestroyed: 1 },
      ],
      usesPerTurn: 1,
    },
  ],
  source: {
    recordId: 1832,
    torSlug: "sacmis",
    catalogueName: "sacmis",
  },
} satisfies IMyloCardEntry;
