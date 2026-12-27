import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "193",
  name: {
    en: "Los Gorilai",
    es: "Los Gorilai",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "vassal",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs: "Un Aliado que porte arma es imbloqueable durante este turno.",
  flavorText:
    "Ni hombres, ni bestias, los señores de la noche se disponen a cazar.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "grant-flags",
          amount: 0,
          target: {
            side: "any",
            area: "single",
            lineage: "none",
            flags: ["RequiresWeapon"],
          },
          duration: "turn",
          cardFlags: ["Unblockable"],
        },
      ],
    },
  ],
  source: {
    recordId: 1705,
    torSlug: "los-gorilai",
    catalogueName: "los gorilai",
  },
} satisfies IMyloCardEntry;
