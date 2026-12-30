import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "122",
  name: {
    en: "Se Cae el Cielo",
    es: "Se Cae el Cielo",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "courtier",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["destroy", "attack-or-block"],
  abilityNotes: ["Daana Anniversary. Only a declared blocker can be destroyed."],
  abilityTextEs: "Destruye un Aliado de raza Defensor.",
  flavorText: "Los poderosos galos temen que el cielo caiga sobre sus cabezas.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "destroy",
          amount: 1,
          target: {
            side: "any",
            area: "single",
            lineage: "none",
            flags: ["RequiresBlocking"],
            kindFlags: ["Ally"],
          },
        },
      ],
    },
  ],
  source: {
    recordId: 8979,
    torSlug: "se_cae_el_cielo",
    catalogueName: "se cae el cielo",
  },
} satisfies IMyloCardEntry;
