import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "040",
  name: {
    en: "Averix el Sabio",
    es: "Averix el Sabio",
  },
  kind: "ally",
  lineage: "defender",
  rarity: "royal",
  cost: 3,
  force: 3,
  printedKeywords: [],
  abilityFamilies: ["cancel-or-suppress", "draw"],
  abilityNotes: [
    "Daana Anniversary. Optional non-Gold suppression until departure. Optional final draw with a Druid.",
  ],
  abilityTextEs:
    "Mientras Averix el Sabio esté en juego, tu oponente no puede activar efectos que duren hasta el Final del Turno o hasta la Fase Final.",
  flavorText: "Un hombre se opondrá a César, ¿será un héroe o un loco? Será un druida.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "suppress-abilities",
          amount: 1,
          select: 1,
          optional: 1,
          minCount: 0,
          maxCount: 1,
          duration: "while-source-in-play",
          target: {
            side: "any",
            area: "single",
            lineage: "none",
            flags: [],
            kindFlags: ["AnyNonGold"],
            withAbility: 1,
          },
        },
      ],
    },
    {
      trigger: "end-turn",
      goldCost: 0,
      condition: {
        kind: "controls-named-card",
        side: "own",
        nameWord: "druida",
        kindFlags: ["Ally"],
        count: 1,
      },
      operations: [{ kind: "draw", amount: 1, optional: 1, fromZones: ["Castle"] }],
    },
  ],
  source: {
    recordId: 8897,
    torSlug: "averix_el_sabio",
    catalogueName: "averix el sabio",
  },
} satisfies IMyloCardEntry;
