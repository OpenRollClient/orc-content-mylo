import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "057",
  name: {
    en: "Hunos",
    es: "Hunos",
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
    "En respuesta a declarar tu ataque, busca un Aliado en tu Cementerio y ponlo en juego. Debe ser declarado atacante.",
  flavorText:
    "Un enemigo formidable ha llegado desde las estepas, ¿Quién le hará frente?.",
  behavior: [],
  deferredReason:
    "Requires an attacker-side response window before Block assignment to put a Graveyard Ally directly into Zone.Attack as a blockable declared attacker.",
  source: {
    recordId: 8850,
    torSlug: "hunos",
    catalogueName: "hunos",
  },
} satisfies IMyloCardEntry;
