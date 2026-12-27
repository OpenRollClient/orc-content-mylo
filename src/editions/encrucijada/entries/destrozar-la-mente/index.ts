import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "267",
  name: {
    en: "Destrozar la Mente",
    es: "Destrozar la Mente",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "royal",
  cost: 1,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Mira la mano de tu oponente para elegir una carta que no sea Oro, ésta y todas sus copias no pueden ser jugadas en el próximo turno.",
  flavorText:
    "El monje Ishatita abrió el cofre, se le dijo que Bastet no admitía intrusos, pero nadie escucha las viejas historias. Su mente es ahora parte del pantano más oscuro.",
  behavior: [],
  deferredReason:
    "Requires a cardNameKey-scoped play restriction banning plays of a chosen opposing Hand card and its copies during the next turn.",
  source: {
    recordId: 9254,
    torSlug: "destrozar_la_mente",
    catalogueName: "destrozar la mente",
  },
} satisfies IMyloCardEntry;
