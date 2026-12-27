import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "257",
  name: {
    en: "Kenneth I",
    es: "Kenneth I",
  },
  kind: "ally",
  lineage: "defender",
  rarity: "royal",
  cost: 2,
  force: 1,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Puedes desterrar Kenneth I para anular la habilidad de una carta y todas sus copias, hasta la Fase Final.",
  flavorText:
    "Mac Alpin, ten cuidado con aquellos que dominaron antes que tú, sé más astuto, aprende de sus errores. Esa es la fórmula para mantener el poder",
  behavior: [],
  deferredReason:
    "BanishSelf is supported, but SuppressAbilities cannot match a targeted in-play card and all copies sharing its cardNameKey.",
  source: {
    recordId: 9114,
    torSlug: "kenneth_i",
    catalogueName: "kenneth i",
  },
} satisfies IMyloCardEntry;
