import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "138",
  name: {
    en: "Nwyre Totem",
    es: "Tótem de Nwyre",
  },
  kind: "totem",
  lineage: "none",
  rarity: "courtier",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["resource-cost", "draw"],
  abilityNotes: ["Pay 1 Gold and draw 1."],
  abilityTextEs: "Paga 1 de oro y roba 1 carta.",
  flavorText:
    "La diosa del espacio y las estrellas vigila desde lo alto a sus seguidores.",
  behavior: [
    {
      trigger: "activate",
      goldCost: 1,
      operations: [
        {
          kind: "draw",
          amount: 1,
          fromZones: "castle",
        },
      ],
      usesPerTurn: 50,
      optional: 1,
    },
  ],
  source: {
    recordId: 1414,
    torSlug: "totem-de-nwyre",
    catalogueName: "totem de nwyre",
    unityArtworkId: 538,
  },
} satisfies IMyloCardEntry;
