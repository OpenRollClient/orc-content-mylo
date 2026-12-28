import type { IMyloLocalCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "161",
  name: {
    en: "Caja De Pandora",
    es: "Caja De Pandora",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "royal",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["look-or-reveal", "play-permission", "move-or-reorder"],
  abilityNotes: [
    "Resolve one top card for each seat. Allies enter under their owner's control and all other kinds go to that owner's graveyard.",
  ],
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "top-n-branch",
          amount: 1,
          target: {
            side: "own",
            area: "single",
            lineage: "none",
            flags: [],
            kindFlags: ["Ally"],
          },
          matchZone: "defense",
          matchPlacement: "free-play",
          freePlayForOwner: 1,
          missZone: "graveyard",
        },
        {
          kind: "top-n-branch",
          amount: 1,
          target: {
            side: "opposing",
            area: "single",
            lineage: "none",
            flags: [],
            kindFlags: ["Ally"],
          },
          matchZone: "defense",
          matchPlacement: "free-play",
          freePlayForOwner: 1,
          missZone: "graveyard",
        },
      ],
    },
  ],
  source: {
    legacyId: "caja_de_pandora_el_reto",
    catalogueName: "CAJA DE PANDORA",
  },
} satisfies IMyloLocalCardEntry;
