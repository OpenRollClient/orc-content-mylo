import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "045",
  name: {
    en: "Transmutation",
    es: "Transmutación",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "royal",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: [
    "cancel-or-suppress",
    "change-type-or-race",
    "attack-or-block",
    "modify-force",
  ],
  abilityNotes: [
    "During your vigil, suppress your Totems' abilities and treat them as Allies through turn end.",
    "They can attack in your attack phase with Force equal to their cost.",
  ],
  abilityTextEs:
    "En tu fase de vigilia y hasta el final del turno, tus Tótem pierden su habilidad y se consideran Aliados. En tu fase de ataque pueden ser declarados atacantes, con fuerza igual a su coste.",
  flavorText:
    "El agua en vinagre, la sangre en fuego. Tu cuerpo guarda muchos secretos, pequeño hermano",
  behavior: [],
  deferredReason:
    "Requires animating Totems from Support into attacking Allies with Force equal to each Totem Gold cost and reverting both kind and zone back to Support at end of turn.",
  source: {
    recordId: 1321,
    torSlug: "transmutacion",
    catalogueName: "transmutacion",
    unityArtworkId: 445,
  },
} satisfies IMyloCardEntry;
