import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "050",
  name: {
    en: "Caballeria Pesada",
    es: "Caballeria Pesada",
  },
  kind: "ally",
  lineage: "knight",
  rarity: "vassal",
  cost: 2,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Si en tu Fase de Vigilia tienes 3 copias de Caballería Pesada en juego, puedes destruirlas para que tu oponente bote 6 cartas.",
  flavorText: "Arrasarán todo a su paso por un solo objetivo: Tierra Santa.",
  behavior: [
    {
      trigger: "activate",
      goldCost: 0,
      operations: [
        {
          kind: "destroy",
          amount: 0,
          target: {
            side: "own",
            area: "all",
            lineage: "none",
            flags: ["MatchSelfName"],
            zones: ["InPlay"],
            kindFlags: ["Ally"],
          },
        },
        {
          kind: "mill-opponent",
          amount: 6,
        },
      ],
      usesPerTurn: 1,
      condition: {
        kind: "controls-named-card",
        count: 3,
        side: "own",
        cardNameKey: "caballeria-pesada",
      },
    },
  ],
  source: {
    recordId: 8779,
    torSlug: "caballeria_pesada",
    catalogueName: "caballeria pesada",
  },
} satisfies IMyloCardEntry;
