import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "149",
  name: {
    en: "Pikemen",
    es: "Piqueros",
  },
  kind: "ally",
  lineage: "knight",
  rarity: "vassal",
  cost: 3,
  force: 2,
  printedKeywords: ["Exhume"],
  abilityFamilies: ["resource-cost", "play-permission"],
  abilityNotes: [
    "During your vigil, if these Pikemen are in your graveyard, optionally pay their cost to put them into play.",
  ],
  abilityTextEs:
    "En tu fase de vigilia, si Piqueros está en tu cementerio, puedes pagar su coste y ponerlo en juego.",
  flavorText:
    "Los Piqueros son soldados reclutados del pueblo, custodian la frontera sur de aquellos invasores de ultramar.",
  rules: {
    flags: ["Exhume"],
  },
  original: {
    kind: "ally",
    printedKeywords: [],
  },
  source: {
    recordId: 1425,
    torSlug: "piqueros",
    catalogueName: "piqueros",
    unityArtworkId: 549,
  },
} satisfies IMyloCardEntry;
