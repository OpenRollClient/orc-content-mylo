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
  behavior: [],
  deferredReason:
    "Requires filtering the CardPlay response window specifically to opposing counter-play cards responding to one of your cards.",
  source: {
    recordId: 9248,
    torSlug: "invocar_chacales",
    catalogueName: "invocar chacales",
  },
} satisfies IMyloCardEntry;
