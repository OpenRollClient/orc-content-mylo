import type { IMyloLocalCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "140",
  name: {
    en: "Caballo De Troya",
    es: "Caballo De Troya",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "courtier",
  cost: 4,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["choose-mode-or-name", "restrict-actions"],
  abilityNotes: [
    "An opposing ally in either line supplies the name for a permanent restriction on further plays by its controller.",
  ],
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "apply-aura",
          amount: 1,
          target: {
            side: "opposing",
            area: "single",
            lineage: "none",
            flags: [],
            zones: ["Attack", "Defense"],
          },
          useName: 1,
          duration: "permanent",
          aura: {
            side: "opposing",
            denyPlays: 1,
          },
        },
      ],
    },
  ],
  source: {
    legacyId: "caballo_de_troya_el_reto",
    catalogueName: "CABALLO DE TROYA",
  },
} satisfies IMyloLocalCardEntry;
