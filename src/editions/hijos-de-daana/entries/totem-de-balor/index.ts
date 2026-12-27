import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "218",
  name: {
    en: "Totem de Balor",
    es: "Totem de Balor",
  },
  kind: "totem",
  lineage: "none",
  rarity: "vassal",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Mientras Tótem de Balor esté en juego, Balor no puede ser destruido ni anulado.",
  flavorText:
    "El señor de las tinieblas ha construido un suntuoso santuario para que su pueblo le adore y venere.",
  behavior: [],
  rules: {
    auras: [
      {
        side: "any",
        kindFlags: ["Ally"],
        cardNameKey: "balor",
        cardFlags: ["Indestructible"],
        protectionFlags: ["CannotBeCountered"],
      },
    ],
  },
  source: {
    recordId: 9075,
    torSlug: "totem_de_balor",
    catalogueName: "totem de balor",
  },
} satisfies IMyloCardEntry;
