import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "005",
  name: {
    en: "Hera",
    es: "Hera",
  },
  kind: "ally",
  lineage: "olympian",
  rarity: "royal",
  cost: 4,
  force: 2,
  printedKeywords: [],
  abilityFamilies: ["protection", "banish"],
  abilityNotes: [],
  abilityTextEs:
    "Si Hera es afectada por una habilidad oponente, puedes redirigir esa habilidad a una carta oponente en juego.",
  flavorText: "Celosa y herida…¿puede haber algo mas peligroso?.",
  behavior: [
    {
      trigger: "response-play",
      goldCost: 0,
      usesPerTurn: 1,
      triggerFilter: { side: "opposing" },
      responseTriggers: ["card-play", "ability-activation"],
      operations: [
        {
          kind: "banish",
          amount: 1,
          select: 1,
          asCost: 1,
          target: {
            side: "own",
            area: "single",
            lineage: "none",
            flags: ["IncludeGold"],
            zones: ["Hand"],
            kindFlags: ["Any"],
          },
        },
        {
          kind: "prevent-effect",
          preventKind: "ability-effect",
          amount: 1,
          select: 1,
          target: {
            side: "own",
            area: "single",
            lineage: "olympian",
            flags: [],
            kindFlags: ["Ally"],
            zones: ["Defense", "Attack"],
          },
        },
      ],
    },
  ],
  source: {
    recordId: 1517,
    torSlug: "hera",
    catalogueName: "hera",
  },
} satisfies IMyloCardEntry;
