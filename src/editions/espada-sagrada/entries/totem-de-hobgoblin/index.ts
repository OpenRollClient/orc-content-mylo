import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "209",
  name: {
    en: "Hobgoblin Totem",
    es: "Tótem de Hobgoblin",
  },
  kind: "totem",
  lineage: "none",
  rarity: "vassal",
  cost: 6,
  force: null,
  printedKeywords: [],
  abilityFamilies: [
    "choose-mode-or-name",
    "resource-cost",
    "mill",
    "destroy",
    "draw",
  ],
  abilityNotes: [
    "During your vigil, optionally choose one mode.",
    "Pay 4 Gold to mill 4 from the opposing Castle, or destroy this Totem to draw 2.",
  ],
  abilityTextEs:
    "En tu fase de vigilia, puedes elegir: Pagar 4 de oro, para que tu oponente bote 4 cartas; o destruir a Tótem Hobgoblin, para robar 2 cartas.",
  flavorText:
    "Danzaran toda la noche, hasta que se caigan rendidos o hasta destrozar su tótem, lo que pase primero.",
  behavior: [],
  deferredReason:
    "Requires per-mode distinct costs (pay 4 Gold vs destroy self) inside a single activation.",
  original: {
    kind: "weapon",
    printedKeywords: [],
  },
  source: {
    recordId: 1485,
    torSlug: "totem-de-hobgoblin",
    catalogueName: "totem de hobgoblin",
    unityArtworkId: 609,
  },
} satisfies IMyloCardEntry;
