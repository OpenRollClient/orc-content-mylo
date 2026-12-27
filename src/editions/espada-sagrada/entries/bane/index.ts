import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "112",
  name: {
    en: "Bane",
    es: "Bane",
  },
  kind: "ally",
  lineage: "faerie",
  rarity: "courtier",
  cost: 4,
  force: 1,
  printedKeywords: [],
  abilityFamilies: ["move-or-reorder"],
  abilityNotes: [
    "On entry, optionally choose one opposing Gold with an ability and have its controller shuffle it into their Castle.",
  ],
  abilityTextEs:
    "Cuando Bane entra en juego puedes elegir, de tu oponente, un oro con habilidad para que lo baraje en su mazo castillo.",
  flavorText: "La sombra de un hombre ambicioso, el destino de los crueles.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "move-card",
          amount: 1,
          select: 1,
          target: {
            side: "opposing",
            area: "single",
            flags: [],
            lineage: "none",
            kindFlags: ["Gold"],
            zones: ["Paid", "Reserve"],
            withAbility: 1,
          },
          toZone: "castle",
          placement: "castle-shuffle",
          fromZones: ["Paid", "Reserve"],
          optional: 1,
        },
      ],
    },
  ],
  source: {
    recordId: 1388,
    torSlug: "bane",
    catalogueName: "bane",
    unityArtworkId: 512,
  },
} satisfies IMyloCardEntry;
