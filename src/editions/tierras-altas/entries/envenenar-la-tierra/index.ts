import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "263",
  name: {
    en: "Envenenar la Tierra",
    es: "Envenenar la Tierra",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "royal",
  cost: 2,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Si tienes uno o más Aliados de Raza Sombra en juego, destierra hasta 2 Tótem oponentes.",
  flavorText:
    "La serpiente negra mata con su ponzoña todo aquello que alguna vez pudo crecer en esta tierra marchita.",
  behavior: [],
  deferredReason:
    "Banishing up to 2 opposing Totems in play (Operation.Banish for in-play zones resolves only a single upfront targetId rather than multi-target SelectCards).",
  source: {
    recordId: 9120,
    torSlug: "envenenar_la_tierra",
    catalogueName: "envenenar la tierra",
  },
} satisfies IMyloCardEntry;
