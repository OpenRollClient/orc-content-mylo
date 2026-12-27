import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "261",
  name: {
    en: "Sacrificio",
    es: "Sacrificio",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "royal",
  cost: 2,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Elige dos de tus Aliados. Destruye uno de ellos para que el otro sea Indestructible por el resto del juego.",
  flavorText:
    "¿Qué es vivir sin gloria? Prefiero brillar en las estrellas, ahí pertenecen los viejos dioses.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "destroy",
          amount: 1,
          target: {
            side: "own",
            area: "single",
            flags: [],
            lineage: "none",
            kindFlags: ["Ally"],
          },
        },
        {
          kind: "grant-flags",
          amount: 1,
          select: 1,
          target: {
            side: "own",
            area: "single",
            flags: [],
            lineage: "none",
            kindFlags: ["Ally"],
          },
          cardFlags: ["Indestructible"],
          duration: "permanent",
          requireDestroyed: 1,
        },
      ],
      condition: {
        kind: "min-own-allies-in-play",
        count: 2,
      },
    },
  ],
  source: {
    recordId: 9118,
    torSlug: "sacrificio",
    catalogueName: "sacrificio",
  },
} satisfies IMyloCardEntry;
