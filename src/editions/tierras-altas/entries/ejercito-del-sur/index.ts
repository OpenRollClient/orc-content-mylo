import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "353",
  name: {
    en: "Ejercito del Sur",
    es: "Ejercito del Sur",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "vassal",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En respuesta a que 3 copias de tropa esqueleto sean declarados atacantes, juega Ejército del Sur para que ganen 2 a la fuerza hasta la Fase Final.",
  flavorText:
    "Sé que piensas que soy débil, pero no puedo dejar que continúes destruyendo a los inocentes.",
  behavior: [],
  deferredReason:
    "AttackDeclaration response window only opens for the defending seat, not the attacking player declaring 3 copies of Tropa Esqueleto.",
  source: {
    recordId: 9210,
    torSlug: "ejercito_del_sur",
    catalogueName: "ejercito del sur",
  },
} satisfies IMyloCardEntry;
