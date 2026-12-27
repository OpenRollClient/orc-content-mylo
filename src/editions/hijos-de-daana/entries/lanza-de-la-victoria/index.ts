import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "061",
  name: {
    en: "Lanza de la Victoria",
    es: "Lanza de la Victoria",
  },
  kind: "weapon",
  lineage: "none",
  rarity: "royal",
  cost: 2,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "El portador de Lanza de la Victoria gana 3 a la fuerza. En respuesta a bajar un Oro, puedes cambiar el Aliado portador de Lanza de la Victoria.",
  flavorText: "El arma más poderosa de Irlanda, todos querrán tener su poder.",
  behavior: [],
  deferredReason:
    "Trigger.OwnPlay(Gold) is supported, but weapon re-attachment to another bearer without sending to Graveyard on zero open capacity needs a dedicated Reequip operation.",
  source: {
    recordId: 8918,
    torSlug: "lanza_de_la_victoria",
    catalogueName: "lanza de la victoria",
  },
} satisfies IMyloCardEntry;
