import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "124",
  name: {
    en: "Joust",
    es: "Justa",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "courtier",
  cost: 0,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["destroy"],
  abilityNotes: [
    "Destroy your own Ally and an opposing Ally of the same Force.",
  ],
  abilityTextEs: "Destruye uno de tus Aliados y un oponente de igual fuerza.",
  flavorText:
    "A comenzado la primavera, las fiestas comienzan con los caballeros que se enfrentan por el favor de una dama.",
  behavior: [],
  deferredReason:
    "Requires dual-target selection constrained to equal effective Force between own and opposing Ally.",
  source: {
    recordId: 1400,
    torSlug: "justa",
    catalogueName: "justa",
    unityArtworkId: 524,
  },
} satisfies IMyloCardEntry;
