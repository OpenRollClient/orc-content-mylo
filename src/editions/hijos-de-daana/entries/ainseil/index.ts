import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "163",
  name: {
    en: "Ainseil",
    es: "Ainseil",
  },
  kind: "ally",
  lineage: "shadow",
  rarity: "vassal",
  cost: 4,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "El Aliado oponente que bloquee a Ainseil pierde 1 a la fuerza.",
  flavorText:
    "Un pequeño vampiro entrará a tu casa y si no estás dormido has de pagar tu atrevimiento.",
  behavior: [
    {
      trigger: "was-blocked",
      goldCost: 0,
      operations: [
        {
          kind: "modify-turn-force",
          amount: -1,
          target: {
            side: "opposing",
            area: "single",
            flags: [],
            lineage: "none",
            kindFlags: ["Ally"],
          },
          duration: "turn",
          binding: "event-card",
        },
      ],
    },
  ],
  source: {
    recordId: 9020,
    torSlug: "ainseil",
    catalogueName: "ainseil",
  },
} satisfies IMyloCardEntry;
