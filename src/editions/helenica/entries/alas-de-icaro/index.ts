import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "054",
  name: {
    en: "Alas de Icaro",
    es: "Alas de Icaro",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "royal",
  cost: 4,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["mill", "move-or-reorder", "draw"],
  abilityNotes: [
    "Helénica Aniversario #088. Mill two from the opposing Castle, shuffle an opposing Ally into it and draw one.",
  ],
  abilityTextEs:
    "El oponente bota 2 cartas de su Mazo Castillo. Luego, tú barajas un Aliado oponente en su Mazo Castillo y robas 1 carta.",
  flavorText: "Algunas veces los sueños llegan hasta el sol y se transforman en una historia.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "mill-opponent",
          amount: 2,
        },
        {
          kind: "move-card",
          amount: 1,
          target: {
            side: "opposing",
            area: "single",
            lineage: "none",
            flags: [],
          },
          fromZones: ["Defense", "Attack"],
          toZone: "castle",
          placement: "castle-shuffle",
        },
        {
          kind: "draw",
          amount: 1,
          fromZones: "castle",
        },
      ],
    },
  ],
  source: {
    recordId: 1566,
    torSlug: "alas-de-icaro",
    catalogueName: "alas de icaro",
  },
} satisfies IMyloCardEntry;
