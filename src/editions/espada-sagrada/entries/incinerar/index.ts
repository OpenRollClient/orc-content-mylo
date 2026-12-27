import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "126",
  name: {
    en: "Incinerate",
    es: "Incinerar",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "courtier",
  cost: 0,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["destroy"],
  abilityNotes: [
    "Destroy 2 Allies you control and one opposing card.",
    "Exclude Gold.",
  ],
  abilityTextEs:
    "Destruye 2 de tus Aliados y una carta oponente. Incinerar no afecta oros.",
  flavorText:
    "EL mago desquiciado prende fuego a la aldea de su propia gente, ¿Qué demonio guía a sus pensamientos? ¿Qué demonio le quitó el corazón?.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "destroy",
          amount: 1,
          target: {
            side: "opposing",
            area: "single",
            lineage: "none",
            flags: ["AnyNonGold"],
            kindFlags: ["AnyNonGold"],
          },
        },
      ],
      activationCosts: [
        {
          kind: "destroy-own",
          amount: 2,
          zones: ["InPlay"],
          kindFlags: ["Ally"],
        },
      ],
    },
  ],
  source: {
    recordId: 1402,
    torSlug: "incinerar",
    catalogueName: "incinerar",
    unityArtworkId: 526,
  },
} satisfies IMyloCardEntry;
