import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "017",
  name: {
    en: "Wyrm Abismal",
    es: "Wyrm Abismal",
  },
  kind: "ally",
  lineage: "shadow",
  rarity: "royal",
  cost: 4,
  force: 4,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Mientras Wyrm Abismal esté en juego, en respuesta a que uno de tus Aliados de raza Sombra sea destruido, tu oponente debe destruir uno de sus Aliados a su elección.",
  flavorText:
    "Sus llamas arderán por la eternidad, el padre de todos los dragones piensa en una sola cosa: ¡venganza!.",
  behavior: [
    {
      trigger: "other-destroyed",
      goldCost: 0,
      operations: [
        {
          kind: "destroy",
          amount: 1,
          target: {
            side: "opposing",
            area: "single",
            flags: [],
            lineage: "none",
            kindFlags: ["Ally"],
          },
          opponentChooses: 1,
          maxCount: 1,
        },
      ],
      triggerFilter: {
        side: "own",
        kindFlags: ["Ally"],
        lineage: "shadow",
      },
    },
  ],
  source: {
    recordId: 8874,
    torSlug: "wyrm_abismal",
    catalogueName: "wyrm abismal",
  },
} satisfies IMyloCardEntry;
