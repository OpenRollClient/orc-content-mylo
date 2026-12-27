import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "357",
  name: {
    en: "Totem de Macha",
    es: "Totem de Macha",
  },
  kind: "totem",
  lineage: "none",
  rarity: "vassal",
  cost: 4,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Mientras Tótem de Macha esté en juego, Macha gana 2 a la fuerza y es imbloqueable.",
  flavorText:
    "Señora de la guerra, danos tu fuerza, yo seré tan valiente como tú desees.",
  behavior: [],
  rules: {
    auras: [
      {
        side: "any",
        kindFlags: ["Ally"],
        cardNameKey: "macha",
        forceDelta: 2,
        cardFlags: ["Unblockable"],
      },
    ],
  },
  source: {
    recordId: 9214,
    torSlug: "totem_de_macha",
    catalogueName: "totem de macha",
  },
} satisfies IMyloCardEntry;
