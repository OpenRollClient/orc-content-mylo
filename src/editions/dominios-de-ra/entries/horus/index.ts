import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "004",
  name: {
    en: "Horus",
    es: "Horus",
  },
  kind: "ally",
  lineage: "eternal",
  rarity: "royal",
  cost: 3,
  force: 3,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Cuando Horus entra en juego, puedes jugar un Talismán de tu mano de coste 3 o menos sin pagar su coste.",
  flavorText:
    "Soy el hijo siempre vital. Gobernador de la luz inmortal, toda la magia pasa a través de mí. Si sigues este camino, encontrarás virtud y justicia.",
  behavior: [],
  deferredReason:
    "Requires a one-shot free cast of a Talisman of cost 3 or less from Hand resolving its Enter effect.",
  source: {
    recordId: 1752,
    torSlug: "horus",
    catalogueName: "horus",
  },
} satisfies IMyloCardEntry;
