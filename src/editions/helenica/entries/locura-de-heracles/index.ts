import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "131",
  name: {
    en: "Locura de Heracles",
    es: "Locura de Heracles",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "courtier",
  cost: 1,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["modify-force"],
  abilityNotes: [
    "Hellenic anniversary #207. Permanently strengthen any friendly Ally by two Force.",
  ],
  abilityTextEs: "Heracles gana 2 a la fuerza permanentemente.",
  flavorText: "Gracias a la maldad de una diosa, el héroe será una bestia.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "modify-turn-force",
          amount: 2,
          duration: "permanent",
          target: { side: "own", area: "single", lineage: "none", flags: [], kindFlags: ["Ally"] },
        },
      ],
    },
  ],
  source: {
    recordId: 1643,
    torSlug: "locura-de-heracles",
    catalogueName: "locura de heracles",
  },
} satisfies IMyloCardEntry;
