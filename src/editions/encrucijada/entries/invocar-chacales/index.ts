import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "261",
  name: {
    en: "Invocar Chacales",
    es: "Invocar Chacales",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "royal",
  cost: 0,
  force: null,
  printedKeywords: ["Unique"],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs: "Única. Anula una carta que anule una de tus cartas.",
  flavorText:
    "Los chacales del desierto obedecen mi llamado, no lo olvides. Recuerda que puedo hacer un glorioso festín con tu carne.",
  behavior: [
    {
      trigger: "response-play",
      goldCost: 0,
      operations: [
        {
          kind: "counter-play",
          amount: 1,
        },
      ],
      responseTriggers: ["counter-attempt"],
      triggerFilter: {
        side: "opposing",
      },
    },
  ],
  rules: {
    flags: ["Unique"],
  },
  source: {
    recordId: 9248,
    torSlug: "invocar_chacales",
    catalogueName: "invocar chacales",
  },
} satisfies IMyloCardEntry;
