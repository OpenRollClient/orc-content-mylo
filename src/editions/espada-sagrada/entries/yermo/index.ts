import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "195",
  name: {
    en: "Wasteland",
    es: "Yermo",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "vassal",
  cost: 2,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["move-or-reorder"],
  abilityNotes: ["Return an opposing Ally carrying a Weapon to hand."],
  abilityTextEs: "Sube a la mano un Aliado oponente que porte un arma.",
  flavorText:
    "Las armas están rotas, los caballos y los hombres heridos, los buitres cobran su parte. Es en este momento desolado cuando los soldados comienzan a pensar en lo que han hecho.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "move-card",
          amount: 1,
          target: {
            side: "opposing",
            area: "single",
            lineage: "none",
            flags: ["RequiresWeapon"],
          },
          fromZones: ["InPlay"],
          toZone: "hand",
        },
      ],
    },
  ],
  source: {
    recordId: 1471,
    torSlug: "yermo",
    catalogueName: "yermo",
    unityArtworkId: 595,
  },
} satisfies IMyloCardEntry;
