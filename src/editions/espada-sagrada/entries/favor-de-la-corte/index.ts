import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "127",
  name: {
    en: "Court's Favor",
    es: "Favor de la Corte",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "courtier",
  cost: 2,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["move-or-reorder"],
  abilityNotes: [
    "Choose an opposing card other than Gold and return it to hand.",
  ],
  abilityTextEs:
    "Elige una carta oponente y devuélvela a su mano. Favor de la Corte no afecta oros.",
  flavorText:
    "Si obtienes la gracia de la corte, honra tu palabra, no traiciones al espíritu de la caballería y el buen nombre de tu maestro.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "move-card",
          amount: 1,
          target: {
            side: "opposing",
            area: "single",
            lineage: "none",
            flags: ["AnyNonGold"],
            kindFlags: ["AnyNonGold"],
          },
          fromZones: ["InPlay"],
          toZone: "hand",
        },
      ],
    },
  ],
  source: {
    recordId: 1403,
    torSlug: "favor-de-la-corte",
    catalogueName: "favor de la corte",
    unityArtworkId: 527,
  },
} satisfies IMyloCardEntry;
