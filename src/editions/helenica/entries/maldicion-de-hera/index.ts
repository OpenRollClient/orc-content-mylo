import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "042",
  name: {
    en: "Maldicion de Hera",
    es: "Maldicion de Hera",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "royal",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Hasta el final del turno, puedes modificar la fuerza de un Aliado oponente entre 0 y 10.",
  flavorText:
    "No puedes jugar con una diosa, si ella quiere destruirte, tus días estan contados.",
  behavior: [],
  deferredReason:
    "Choose a Force value from 0 to 10 for the targeted opposing Ally.",
  source: {
    recordId: 1554,
    torSlug: "maldicion-de-hera",
    catalogueName: "maldicion de hera",
  },
} satisfies IMyloCardEntry;
