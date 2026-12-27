import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "229",
  name: {
    en: "Antorcha Olimpica",
    es: "Antorcha Olimpica",
  },
  kind: "gold",
  lineage: "none",
  rarity: "royal",
  cost: 0,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Si tienes en juego 2 o más Aliados de raza Héroe, puedes desterrar Antorcha Olímpica para destruir una carta de tu oponente.",
  flavorText:
    "Tu luz guía mi noche, seré fuerte, honesto y limpio; esperanza mía nunca mueras ni te entierres en la noche del hades.",
  goldValue: 1,
  rules: {
    flags: ["ActiveGold"],
  },
  behavior: [
    {
      trigger: "activate",
      goldCost: 0,
      operations: [
        {
          kind: "destroy",
          amount: 1,
          target: {
            side: "opposing",
            area: "single",
            lineage: "none",
            flags: ["IncludeGold"],
            zones: ["AllPlay"],
            kindFlags: ["Any"],
          },
        },
      ],
      activationCosts: [
        {
          kind: "banish-from-zone",
          amount: 1,
          zones: ["GoldPlay"],
          kindFlags: ["Gold"],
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
    recordId: 1741,
    torSlug: "antorcha-olimpica",
    catalogueName: "antorcha olimpica",
  },
} satisfies IMyloCardEntry;
