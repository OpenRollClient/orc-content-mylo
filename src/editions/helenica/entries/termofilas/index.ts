import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "055",
  name: {
    en: "Termofilas",
    es: "Termofilas",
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
    "Si tienes dos o más Aliados de raza Héroe en juego, ganan 2 a la fuerza hasta el final del turno.",
  flavorText: "Unos pocos héroes pueden mucho más que un gran ejército.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "modify-turn-force",
          amount: 2,
          target: {
            side: "own",
            area: "all",
            lineage: "hero",
            flags: [],
          },
          duration: "turn",
        },
      ],
      condition: {
        kind: "min-own-lineage-in-play",
        count: 2,
        lineage: "hero",
      },
    },
  ],
  source: {
    recordId: 1567,
    torSlug: "termofilas",
    catalogueName: "termofilas",
  },
} satisfies IMyloCardEntry;
