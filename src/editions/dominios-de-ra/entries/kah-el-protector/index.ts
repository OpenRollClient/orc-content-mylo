import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "171",
  name: {
    en: "Kah el Protector",
    es: "Kah el Protector",
  },
  kind: "ally",
  lineage: "pharaoh",
  rarity: "vassal",
  cost: 3,
  force: 1,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Mientras Kah el Protector esté en juego, no puedes jugar Aliados de raza Sacerdote. En respuesta a que tu oponente juegue un Aliado de raza Sacerdote, puedes pagar el coste de ese Aliado para anularlo.",
  flavorText:
    "Jamás permitiré que los sacerdotes tomen el poder. El estado seguirá siendo para el Faraón y sus generales, nunca para dioses infames.",
  behavior: [],
  deferredReason:
    "Check the Priest response filter and charge the pending card's cost.",
  source: {
    recordId: 1919,
    torSlug: "kah-el-protector",
    catalogueName: "kah el protector",
  },
} satisfies IMyloCardEntry;
