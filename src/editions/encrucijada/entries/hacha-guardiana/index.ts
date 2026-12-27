import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "276",
  name: {
    en: "Hacha Guardiana",
    es: "Hacha Guardiana",
  },
  kind: "weapon",
  lineage: "none",
  rarity: "royal",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En respuesta a que el portador de Hacha Guardiana sea bloqueado, puedes elegir que haga daño al Mazo Castillo oponente como si no hubiera sido bloqueado.",
  flavorText:
    "Te protegeré padre Faraón, madre Isis, los templos están seguros mientras yo esté aquí.",
  behavior: [],
  deferredReason:
    "Requires Trigger.WasBlocked on an attached Weapon and dealing full unblocked combat damage despite being blocked.",
  source: {
    recordId: 9263,
    torSlug: "hacha_guardiana",
    catalogueName: "hacha guardiana",
  },
} satisfies IMyloCardEntry;
