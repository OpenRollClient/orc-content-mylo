import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "172",
  name: {
    en: "Nike",
    es: "Nike",
  },
  kind: "ally",
  lineage: "olympian",
  rarity: "vassal",
  cost: 3,
  force: 2,
  printedKeywords: [],
  abilityFamilies: ["destroy", "mill"],
  abilityNotes: ["Once per Vigil sacrifice another friendly Ally to mill two opposing cards."],
  abilityTextEs:
    "En tu Fase de Vigilia, puedes destruir a Nike para que tu oponente bote 2 cartas de su Mazo Castillo.",
  flavorText:
    "La alada diosa de la victoria levanta el vuelo, mientras los mortales esperamos la batalla.",
  behavior: [
    {
      trigger: "activate",
      goldCost: 0,
      usesPerTurn: 1,
      condition: { kind: "during-vigil" },
      operations: [
        {
          kind: "destroy",
          amount: 1,
          asCost: 1,
          target: {
            side: "own",
            area: "single",
            flags: ["ExcludeSelf"],
            lineage: "none",
            kindFlags: ["Ally"],
          },
        },
        { kind: "mill-opponent", amount: 2, requireDestroyed: 1 },
      ],
    },
  ],
  source: {
    recordId: 1684,
    torSlug: "nike",
    catalogueName: "nike",
  },
} satisfies IMyloCardEntry;
