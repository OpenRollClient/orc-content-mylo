import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "042",
  name: {
    en: "Lancelot's Betrayal",
    es: "La Traición de Lancelot",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "royal",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["destroy", "mill"],
  abilityNotes: [
    "Destroy your own Ally to mill the opponent's Castle by that Ally's Force.",
  ],
  abilityTextEs:
    "Destruye uno de tus Aliados para que tu oponente bote tantas cartas como fuerza tenga el Aliado.",
  flavorText:
    "Tan sólo un amigo podría causar esta herida tan profunda. Una pasión puede elevar a los hombres a derribar reinos…",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "destroy",
          amount: 0,
          target: {
            side: "own",
            area: "single",
            lineage: "none",
            flags: [],
          },
        },
        {
          kind: "mill-opponent-by-destroyed-force",
          amount: 0,
        },
      ],
    },
  ],
  source: {
    recordId: 1318,
    torSlug: "la-traicion-de-lancelot",
    catalogueName: "la traicion de lancelot",
    unityArtworkId: 442,
  },
} satisfies IMyloCardEntry;
