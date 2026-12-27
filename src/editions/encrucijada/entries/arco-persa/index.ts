import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "320",
  name: {
    en: "Arco Persa",
    es: "Arco Persa",
  },
  kind: "weapon",
  lineage: "none",
  rarity: "courtier",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Cuando Arco Persa entra en juego, puedes robar una carta. En respuesta a que el portador haga daño al Mazo Castillo, sube a la Mano oponente uno de sus Aliados.",
  flavorText:
    "La caballería Persa arrasó nuestras defensas, sus flechas destrozaban a nuestras fuerzas, su ocupación no tuvo nada de honorable, y sí mucho de cruel.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "draw",
          amount: 1,
          fromZones: "castle",
        },
      ],
      optional: 1,
    },
    {
      trigger: "bearer-deals-castle-damage",
      goldCost: 0,
      operations: [
        {
          kind: "move-card",
          amount: 1,
          target: {
            side: "opposing",
            area: "single",
            lineage: "none",
            flags: [],
          },
          fromZones: ["InPlay"],
          toZone: "hand",
          minCount: 1,
          maxCount: 1,
        },
      ],
    },
  ],
  source: {
    recordId: 9307,
    torSlug: "arco_persa",
    catalogueName: "arco persa",
  },
} satisfies IMyloCardEntry;
