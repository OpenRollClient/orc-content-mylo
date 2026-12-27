import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "083",
  name: {
    en: "Sir Baldwin",
    es: "Sir Baldwin",
  },
  kind: "ally",
  lineage: "knight",
  rarity: "courtier",
  cost: 2,
  force: 1,
  printedKeywords: [],
  abilityFamilies: ["look-or-reveal", "move-or-reorder"],
  abilityNotes: [
    "When destroyed, optionally look at the top 3 of your Castle and put them back in any order.",
  ],
  abilityTextEs:
    "Si es destruido, puedes ver las 3 cartas superiores de tu mazo castillo y devolverlas en el orden que quieras.",
  flavorText:
    "Sus establos son legendarios, no hay caballos mejores que los suyos, a lo menos no en el reino de los vivos.",
  behavior: [
    {
      trigger: "destroyed",
      goldCost: 0,
      operations: [
        {
          kind: "look-and-reorder",
          amount: 3,
          fromZones: ["Castle"],
          placement: "castle-top",
        },
      ],
      optional: 1,
    },
  ],
  source: {
    recordId: 1359,
    torSlug: "sir-baldwin",
    catalogueName: "sir baldwin",
    unityArtworkId: 483,
  },
} satisfies IMyloCardEntry;
