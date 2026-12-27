import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "191",
  name: {
    en: "Hipocampo",
    es: "Hipocampo",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "vassal",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Si en juego está Poseidón, tus Aliados de raza Olímpico ganan 1 a la fuerza.",
  flavorText:
    "Gentil y dócil, el caballo marino es el perfecto aliado para los dioses marinos.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "modify-turn-force",
          amount: 1,
          target: {
            side: "own",
            area: "all",
            lineage: "olympian",
            flags: [],
          },
          duration: "turn",
        },
      ],
      condition: {
        kind: "controls-named-card",
        count: 1,
        side: "any",
        cardNameKey: "poseidon",
      },
    },
  ],
  source: {
    recordId: 1703,
    torSlug: "hipocampo",
    catalogueName: "hipocampo",
  },
} satisfies IMyloCardEntry;
