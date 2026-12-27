import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "032",
  name: {
    en: "Morgana",
    es: "Morgana",
  },
  kind: "ally",
  lineage: "faerie",
  rarity: "royal",
  cost: 4,
  force: 2,
  printedKeywords: ["Errante"],
  abilityFamilies: ["uniqueness", "resource-cost", "destroy", "banish"],
  abilityNotes: [
    "Limit the controller to one Morgana in play.",
    "During your vigil, once per turn optionally destroy your own Ally to banish an opposing Ally.",
  ],
  abilityTextEs:
    "Solo puedes tener una Morgana en juego. En tu fase de vigilia y una vez por turno, puedes destruir uno de tus aliados para desterrar un aliado oponente.",
  flavorText:
    "Si la venganza no corrompiese su alma, si el odio no corrompiese su corazón, ella sería tan poderosa como Merlín, pero gracias al creador, ella sólo es la esclava de su hijo Mordred.",
  rules: {
    flags: ["Errante"],
  },
  behavior: [
    {
      trigger: "activate",
      goldCost: 0,
      operations: [
        {
          kind: "banish",
          amount: 1,
          target: {
            side: "opposing",
            area: "single",
            lineage: "none",
            flags: [],
          },
        },
      ],
      usesPerTurn: 1,
      activationCosts: [
        {
          kind: "destroy-own",
          amount: 1,
          zones: ["InPlay"],
          kindFlags: ["Ally"],
        },
      ],
      optional: 1,
      condition: {
        kind: "during-vigil",
      },
    },
  ],
  original: {
    kind: "ally",
    printedKeywords: [],
  },
  source: {
    recordId: 1308,
    torSlug: "morgana",
    catalogueName: "morgana",
    unityArtworkId: 432,
  },
} satisfies IMyloCardEntry;
