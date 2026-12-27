import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "340",
  name: {
    en: "Ihy",
    es: "Ihy",
  },
  kind: "ally",
  lineage: "eternal",
  rarity: "vassal",
  cost: 3,
  force: 1,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Cuando Ihy entra en juego, puedes buscar en el Mazo Castillo 3 cartas y ponerlas en la parte superior.",
  flavorText:
    "El dios niño sabe que viene en nuestras vidas, pero el silencio ha sido eternamente abrazado por su alma.",
  behavior: [],
  deferredReason:
    "Requires shuffling Castle before placing 3 searched cards on CastleTop (SearchZone currently shuffles Castle after moving selected cards).",
  source: {
    recordId: 9327,
    torSlug: "ihy",
    catalogueName: "ihy",
  },
} satisfies IMyloCardEntry;
