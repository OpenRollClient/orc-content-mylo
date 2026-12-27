import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "076",
  name: {
    en: "Lady Rachel",
    es: "Lady Rachel",
  },
  kind: "ally",
  lineage: "knight",
  rarity: "courtier",
  cost: 3,
  force: 1,
  printedKeywords: [],
  abilityFamilies: ["banish", "destroy"],
  abilityNotes: [
    "Optionally banish Lady Rachel to destroy an opposing Dragon.",
  ],
  abilityTextEs:
    "Puedes desterrar a Lady Rachel para destruir un Dragón oponente.",
  flavorText:
    "Una mujer con una venganza, una belleza con una sola misión, acabar con el dragón que destruyó sus sueños.",
  behavior: [
    {
      trigger: "activate",
      goldCost: 0,
      operations: [
        {
          kind: "destroy",
          amount: 1,
          target: {
            side: "opposing",
            area: "single",
            lineage: "dragon",
            flags: [],
          },
        },
      ],
      activationCosts: [
        {
          kind: "banish-from-zone",
          amount: 1,
          zones: ["InPlay"],
          kindFlags: ["Ally"],
          lineage: "knight",
        },
      ],
      optional: 1,
    },
  ],
  source: {
    recordId: 1352,
    torSlug: "lady-rachel",
    catalogueName: "lady rachel",
    unityArtworkId: 476,
  },
} satisfies IMyloCardEntry;
