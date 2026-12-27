import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "164",
  name: {
    en: "Dragon Warriors",
    es: "Guerreros del Dragón",
  },
  kind: "ally",
  lineage: "dragon",
  rarity: "vassal",
  cost: 2,
  force: 2,
  printedKeywords: [],
  abilityFamilies: ["banish"],
  abilityNotes: ["If destroyed, banish this Ally."],
  abilityTextEs: "Si es destruida, Guerreros del Dragón, debes desterrarla.",
  flavorText:
    "Hombres sin miedo componen este ejército, hombres que darían todo por sus dioses, aunque muchas veces no comprendan la verdadera razón de esta guerra.",
  behavior: [
    {
      trigger: "destroyed",
      goldCost: 0,
      operations: [
        {
          kind: "banish",
          amount: 0,
          target: {
            side: "own",
            area: "single",
            lineage: "none",
            flags: ["SelfOnly"],
          },
          fromZones: ["Graveyard"],
        },
      ],
    },
  ],
  source: {
    recordId: 1440,
    torSlug: "guerreros-del-dragon",
    catalogueName: "guerreros del dragon",
    unityArtworkId: 564,
  },
} satisfies IMyloCardEntry;
