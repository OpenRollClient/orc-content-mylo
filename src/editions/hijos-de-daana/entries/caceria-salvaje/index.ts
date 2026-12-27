import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "050",
  name: {
    en: "Caceria Salvaje",
    es: "Caceria Salvaje",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "royal",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En respuesta a que uno de tus Aliados de raza Sombra sea destruido, juega Cacería Salvaje para buscar una copia de este Aliado en tu Cementerio o Mazo Castillo y ponerlo en juego sin pagar su coste.",
  flavorText: "La naturaleza tiene una forma poderosa de castigar tus pecados.",
  behavior: [
    {
      trigger: "response-play",
      goldCost: 0,
      operations: [
        {
          kind: "search-zone",
          amount: 1,
          fromZones: ["Graveyard", "Castle"],
          toZone: "defense",
          placement: "free-play",
          target: {
            side: "own",
            area: "single",
            flags: [],
            lineage: "none",
            kindFlags: ["Ally"],
            equalPendingName: 1,
          },
        },
      ],
      responseTriggers: ["destruction"],
      triggerFilter: {
        side: "own",
        kindFlags: ["Ally"],
        lineage: "shadow",
      },
    },
  ],
  source: {
    recordId: 8907,
    torSlug: "caceria_salvaje",
    catalogueName: "caceria salvaje",
  },
} satisfies IMyloCardEntry;
