import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "121",
  name: {
    en: "Eclipse Siniestro",
    es: "Eclipse Siniestro",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "courtier",
  cost: 4,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs: "Sube un Oro oponente a su Mano.",
  flavorText:
    "Un dios oscuro descendió y el sol se escondió bajo sus alas. Nadie habrá de sonreir cuando el malvado imponga sus reglas.",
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
            flags: ["IncludeGold"],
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
    recordId: 8978,
    torSlug: "eclipse_siniestro",
    catalogueName: "eclipse siniestro",
  },
} satisfies IMyloCardEntry;
