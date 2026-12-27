import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "253",
  name: {
    en: "Aed",
    es: "Aed",
  },
  kind: "ally",
  lineage: "defender",
  rarity: "royal",
  cost: 5,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Cuando Aed entra en juego, puedes subir a la Mano de tu oponente dos de sus Aliados.",
  flavorText:
    "El monarca irlandés intentó gobernar las tierras del norte, sin embargo cuatro fuertes enemigos le detuvieron. Debes aprender a esperar lo inesperable.",
  behavior: [],
  deferredReason:
    "Multi-target bounce of 2 opposing Allies from play to Hand (MoveCard from in-play zones resolves only a single upfront targetId instead of multi-card SelectCards).",
  source: {
    recordId: 9110,
    torSlug: "aed",
    catalogueName: "aed",
  },
} satisfies IMyloCardEntry;
