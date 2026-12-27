import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "195",
  name: {
    en: "Ira de los Elementos",
    es: "Ira de los Elementos",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "vassal",
  cost: 5,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Juega Ira de los Elementos para que un Arma en juego se considere un Aliado de igual fuerza que su coste hasta la Fase Final, luego destruye el arma.",
  flavorText:
    "¡Que rujan los vientos, que se baje la niebla y caiga el rayo! Los elementos harán lo que yo quiera esta noche.",
  behavior: [],
  deferredReason:
    "Needs end-of-turn scheduled destruction placed on the animated Weapon target.",
  source: {
    recordId: 9052,
    torSlug: "ira_de_los_elementos",
    catalogueName: "ira de los elementos",
  },
} satisfies IMyloCardEntry;
