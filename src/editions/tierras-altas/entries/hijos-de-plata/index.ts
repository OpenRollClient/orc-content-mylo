import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "259",
  name: {
    en: "Hijos de Plata",
    es: "Hijos de Plata",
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
    "En respuesta a declarar bloqueo, juega Hijos de Plata para buscar un Talismán en tu Mazo Castillo y ponerlo en tu Mano.",
  flavorText:
    "Sólo unos pocos hombres reciben la bendición de la verdadera magia, suya es la misión de preservar nuestras almas.",
  behavior: [],
  deferredReason:
    "Response Talisman triggered specifically by declaring a block (EMyloDuelResponseTriggerKind has no BlockDeclaration trigger).",
  source: {
    recordId: 9116,
    torSlug: "hijos_de_plata",
    catalogueName: "hijos de plata",
  },
} satisfies IMyloCardEntry;
