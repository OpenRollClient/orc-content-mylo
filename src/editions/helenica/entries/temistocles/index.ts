import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "087",
  name: {
    en: "Temistocles",
    es: "Temistocles",
  },
  kind: "ally",
  lineage: "hero",
  rarity: "courtier",
  cost: 3,
  force: 1,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Cuando Temístocles entra en juego, nombra una carta para que ella y todas sus copias pierdan su habilidad mientras Temístocles permanezca en juego.",
  flavorText:
    "El guiará a loa atenienses a su victoria, luego sus ojos han de ver el dolor de ser despreciado por ellos a quienes defiendes.",
  behavior: [],
  deferredReason:
    "ChooseCardName + SuppressAbilities(WhileSourceInPlay) only suppresses copies already in play at entry because chosenCardName is not persisted on the source card for future copies entering play.",
  source: {
    recordId: 1599,
    torSlug: "temistocles",
    catalogueName: "temistocles",
  },
} satisfies IMyloCardEntry;
