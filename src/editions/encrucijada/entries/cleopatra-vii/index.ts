import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "237",
  name: {
    en: "Cleopatra VII",
    es: "Cleopatra VII",
  },
  kind: "ally",
  lineage: "pharaoh",
  rarity: "ultra-real",
  cost: 4,
  force: 3,
  printedKeywords: ["Unique"],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Única. Cuando Cleopatra Vll entra en juego, nombra una raza, los Aliados de esa raza pierden su habilidad mientras Cleopatra Vll esté en juego.",
  flavorText:
    "Su belleza salvó al reino de los invasores, ni César resistió su poder. Sin embargo, Roma es un animal cruel y los fuegos de la historia jamás muestran piedad.",
  rules: {
    flags: ["Unique"],
  },
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "choose-mode",
          amount: 1,
          chooseKind: "choose-lineage",
        },
        {
          kind: "suppress-abilities",
          amount: 0,
          target: {
            side: "any",
            area: "all",
            lineage: "none",
            flags: ["MatchChosenLineage"],
          },
          duration: "while-source-in-play",
        },
      ],
    },
  ],
  source: {
    recordId: 9224,
    torSlug: "cleopatra_vii",
    catalogueName: "cleopatra vll",
  },
} satisfies IMyloCardEntry;
