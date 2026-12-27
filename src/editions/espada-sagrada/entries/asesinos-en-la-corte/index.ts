import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "187",
  name: {
    en: "Assassins at Court",
    es: "Asesinos en la Corte",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "vassal",
  cost: 4,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["destroy"],
  abilityNotes: ["Destroy an opposing Ally whose Force is at most 2."],
  abilityTextEs: "Destruye un Aliado oponente de fuerza 2 ó menor.",
  flavorText:
    "Pagados por un traidor, han entrado en palacio con una extraña misión, matar a Lot.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "destroy-opponent-ally",
          amount: 1,
          maxTargetForce: 2,
        },
      ],
    },
  ],
  source: {
    recordId: 1463,
    torSlug: "asesinos-en-la-corte",
    catalogueName: "asesinos en la corte",
    unityArtworkId: 587,
  },
} satisfies IMyloCardEntry;
