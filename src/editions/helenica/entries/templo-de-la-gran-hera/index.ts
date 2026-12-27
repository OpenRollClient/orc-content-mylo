import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "146",
  name: {
    en: "Templo de la Gran Hera",
    es: "Templo de la Gran Hera",
  },
  kind: "totem",
  lineage: "none",
  rarity: "courtier",
  cost: 4,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Mientras Templo de la Gran Hera esté en juego, no se pueden bajar armas. Todas las armas en juego pierden su habilidad.",
  flavorText:
    "Los templos de Hera son cuidados por sacerdotisas que siguen el difícil temperamento de su diosa.",
  rules: {
    restrictions: [
      {
        side: "any",
        flags: ["NoWeapons"],
      },
    ],
  },
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "suppress-abilities",
          amount: 0,
          target: {
            side: "any",
            area: "all",
            lineage: "none",
            flags: [],
            zones: ["Support", "Attached"],
            kindFlags: ["Weapon"],
          },
          duration: "while-source-in-play",
        },
      ],
    },
    {
      trigger: "other-enters",
      goldCost: 0,
      operations: [
        {
          kind: "suppress-abilities",
          amount: 0,
          target: {
            side: "any",
            area: "single",
            lineage: "none",
            flags: [],
            zones: ["Support", "Attached"],
            kindFlags: ["Weapon"],
          },
          duration: "while-source-in-play",
        },
      ],
      triggerFilter: {
        kindFlags: ["Weapon"],
      },
    },
  ],
  source: {
    recordId: 1658,
    torSlug: "templo-de-la-gran-hera",
    catalogueName: "templo de la gran hera",
  },
} satisfies IMyloCardEntry;
