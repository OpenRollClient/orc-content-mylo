import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "047",
  name: {
    en: "Despertar Oscuro",
    es: "Despertar Oscuro",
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
    "En respuesta a tu Fase de Agrupación, puedes jugar Despertar Oscuro para robar 3 cartas y luego descartar 1 carta.",
  flavorText:
    "Los seres del inframundo se levantan para robar los poderes de la luz.",
  behavior: [],
  deferredReason:
    "Needs RegroupOnly play timing flag and Regroup play window for Talismans.",
  source: {
    recordId: 8904,
    torSlug: "despertar_oscuro",
    catalogueName: "despertar oscuro",
  },
} satisfies IMyloCardEntry;
