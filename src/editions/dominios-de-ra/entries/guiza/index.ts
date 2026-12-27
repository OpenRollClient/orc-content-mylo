import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "067",
  name: {
    en: "Guiza",
    es: "Guiza",
  },
  kind: "totem",
  lineage: "none",
  rarity: "royal",
  cost: 5,
  force: null,
  printedKeywords: ["Unique"],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Cuando Guiza entra en juego, todos los Aliados pierden su Habilidad y son barajados. Mientras esté en juego, no se pueden jugar Aliados. En su Fase de Vigilia, cualquier jugador puede pagar 3 Oros para que uno de sus Tótem se considere un Aliado con fuerza igual a su coste hasta la Fase Final. Carta Única.",
  flavorText:
    "El complejo sistema de pirámides creado en honor de Kéfren y Micerinos, los más grandes faraones de la cuarta dinastía. Un legado de misterio cubrirá para siempre la tierra del Ken",
  behavior: [],
  deferredReason:
    "Requires an ability activatable by either player animating a Totem into an Ally with Force equal to its Gold cost.",
  source: {
    recordId: 1815,
    torSlug: "guiza",
    catalogueName: "guiza",
  },
} satisfies IMyloCardEntry;
