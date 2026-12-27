import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "254",
  name: {
    en: "Baal-Zaphon",
    es: "Baal-Zaphon",
  },
  kind: "ally",
  lineage: "eternal",
  rarity: "royal",
  cost: 1,
  force: 1,
  printedKeywords: ["Errante"],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Indestructible. Indesterrable. Sólo puedes tener un Baal-zaphon en juego. En su Fase de Vigilia, sólo una vez por turno, cada jugador puede barajar 3 cartas de su Cementerio en su Mazo Castillo.",
  flavorText:
    "El rugido de Siria se escuchó en los cielos, su gente trajo a Baal, el dios del trueno y la destrucción. Sus templos están por todo Canaan.",
  behavior: [],
  deferredReason:
    "Requires a symmetric activated ability allowing either player (including the opponent) to activate during their own Vigil Phase.",
  source: {
    recordId: 9241,
    torSlug: "baal_-_zaphon",
    catalogueName: "baal-zaphon",
  },
} satisfies IMyloCardEntry;
