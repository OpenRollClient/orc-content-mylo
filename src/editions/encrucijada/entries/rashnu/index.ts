import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "301",
  name: {
    en: "Rashnu",
    es: "Rashnu",
  },
  kind: "ally",
  lineage: "eternal",
  rarity: "courtier",
  cost: 3,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs: "Cuando Rashnu salga del juego, destruye un Arma o Tótem.",
  flavorText:
    "Soy el defensor de la justicia, el ángel que cuidará a la dinastía de los Darios. Ningún extranjero se salvará de los poderes de su espada.",
  behavior: [
    {
      trigger: "leave",
      goldCost: 0,
      operations: [
        {
          kind: "destroy",
          amount: 1,
          target: {
            side: "any",
            area: "single",
            lineage: "none",
            flags: [],
            zones: ["Support", "Attached"],
            kindFlags: ["Weapon", "Totem"],
          },
        },
      ],
    },
  ],
  source: {
    recordId: 9288,
    torSlug: "rashnu",
    catalogueName: "rashnu",
  },
} satisfies IMyloCardEntry;
