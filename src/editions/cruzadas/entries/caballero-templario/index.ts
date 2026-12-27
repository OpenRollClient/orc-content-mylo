import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "025",
  name: {
    en: "Caballero Templario",
    es: "Caballero Templario",
  },
  kind: "ally",
  lineage: "knight",
  rarity: "courtier",
  cost: 6,
  force: 3,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En tu fase de vigilia, si tienes 3 copias de Caballero Templario en tu cementerio puedes ponerlos en tu línea de defensa sin pagar su coste.",
  flavorText:
    "¿Qué secretos esconden los caballeros del Temple? ¿Seremos dignos de saberlo algún día?.",
  behavior: [
    {
      trigger: "while-in-graveyard",
      goldCost: 0,
      operations: [
        {
          kind: "move-card",
          amount: 3,
          target: {
            side: "own",
            area: "all",
            lineage: "none",
            flags: ["MatchSelfName"],
            zones: ["Graveyard"],
            kindFlags: ["Ally"],
          },
          fromZones: ["Graveyard"],
          toZone: "defense",
          placement: "free-play",
        },
      ],
      usesPerTurn: 1,
      condition: {
        kind: "min-zone-count",
        count: 3,
        kindFlags: ["Ally"],
        zones: ["Graveyard"],
        side: "own",
        cardNameKey: "caballero-templario",
      },
    },
  ],
  source: {
    recordId: 8754,
    torSlug: "caballero_templario",
    catalogueName: "caballero templario",
  },
} satisfies IMyloCardEntry;
