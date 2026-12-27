import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "209",
  name: {
    en: "Escudo Largo",
    es: "Escudo Largo",
  },
  kind: "weapon",
  lineage: "none",
  rarity: "vassal",
  cost: 2,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Si el portador de Escudo Largo es declarado atacante, en la Fase Final es barajado.",
  flavorText:
    "Ligeros y completos, no temas necesitarlo ya que siempre estará ahí para defenderte.",
  rules: {
    forceModifiers: [
      {
        amount: 1,
        condition: "bearer",
        lineage: "none",
      },
    ],
  },
  behavior: [
    {
      trigger: "end-turn",
      goldCost: 0,
      operations: [
        {
          kind: "move-card",
          amount: 1,
          fromZones: ["Defense", "Attack"],
          target: {
            side: "own",
            area: "all",
            lineage: "none",
            flags: [],
            bearerOnly: 1,
          },
          toZone: "castle",
          placement: "castle-shuffle",
        },
      ],
      condition: {
        kind: "bearer-attacked",
      },
    },
  ],
  source: {
    recordId: 9066,
    torSlug: "escudo_largo",
    catalogueName: "escudo largo",
  },
} satisfies IMyloCardEntry;
