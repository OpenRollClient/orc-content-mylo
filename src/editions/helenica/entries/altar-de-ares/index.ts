import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "217",
  name: {
    en: "Altar de Ares",
    es: "Altar de Ares",
  },
  kind: "totem",
  lineage: "none",
  rarity: "vassal",
  cost: 5,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Mientras Altar de Ares esté en juego, todos los Aliados destruidos son desterrados.",
  flavorText:
    "La guerra consumirá tus huesos hermano mío, sus caminos solo llevan a la muerte.",
  behavior: [
    {
      trigger: "other-destroyed",
      goldCost: 0,
      operations: [
        {
          kind: "move-card",
          amount: 1,
          target: {
            side: "any",
            area: "single",
            lineage: "none",
            flags: [],
            zones: ["Graveyard"],
            kindFlags: ["Ally"],
          },
          fromZones: ["Graveyard"],
          toZone: "banished",
        },
      ],
      triggerFilter: {
        side: "any",
        kindFlags: ["Ally"],
      },
    },
  ],
  source: {
    recordId: 1729,
    torSlug: "altar-de-ares",
    catalogueName: "altar de ares",
  },
} satisfies IMyloCardEntry;
