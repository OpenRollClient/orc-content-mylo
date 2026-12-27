import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "059",
  name: {
    en: "Carrera de Carros",
    es: "Carrera de Carros",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "vassal",
  cost: 2,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En respuesta a la Fase Final, dos de tus Aliados atacantes que no hayan sido bloqueados son agrupados.",
  flavorText:
    "Unos pocos corredores valientes merecen ser vitoreados por la multitud.",
  behavior: [],
  deferredReason:
    "Requires an end-of-turn Talisman response window after combat and tracking specifically unblocked attackers (distinct from blocked attackers dealing overflow Castle damage).",
  source: {
    recordId: 8852,
    torSlug: "carrera_de_carros",
    catalogueName: "carrera de carros",
  },
} satisfies IMyloCardEntry;
