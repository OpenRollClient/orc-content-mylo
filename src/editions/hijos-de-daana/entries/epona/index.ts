import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "011",
  name: {
    en: "Epona",
    es: "Epona",
  },
  kind: "ally",
  lineage: "challenger",
  rarity: "royal",
  cost: 2,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Si Epona es destruida nombra una carta de Oro para que todas sus copias en juego sean subidas a la Mano.",
  flavorText: "Diosa de los caballos, guía mi oscura senda",
  behavior: [
    {
      trigger: "destroyed",
      goldCost: 0,
      operations: [
        {
          kind: "choose-mode",
          amount: 0,
          chooseKind: "choose-card-name",
        },
        {
          kind: "move-card",
          amount: 0,
          target: {
            side: "any",
            area: "all",
            lineage: "none",
            flags: ["IncludeGold", "MatchChosenName"],
            zones: ["GoldPlay"],
            kindFlags: ["Gold"],
          },
          fromZones: ["GoldPlay"],
          toZone: "hand",
        },
      ],
    },
  ],
  source: {
    recordId: 8868,
    torSlug: "epona",
    catalogueName: "epona",
  },
} satisfies IMyloCardEntry;
