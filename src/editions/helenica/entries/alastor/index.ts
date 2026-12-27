import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "166",
  name: {
    en: "Alastor",
    es: "Alastor",
  },
  kind: "ally",
  lineage: "olympian",
  rarity: "vassal",
  cost: 3,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "El Aliado oponente que destruya a Alastor, pierde 1 a la fuerza por el resto del juego.",
  flavorText:
    "El ángel de la venganza llevará a cabo su misión, no importa quien se interponga en su camino.",
  behavior: [],
  deferredReason:
    "Trigger.Destroyed does not pass the destroying opposing Ally as target to apply permanent -1 Force.",
  source: {
    recordId: 1678,
    torSlug: "alastor",
    catalogueName: "alastor",
  },
} satisfies IMyloCardEntry;
