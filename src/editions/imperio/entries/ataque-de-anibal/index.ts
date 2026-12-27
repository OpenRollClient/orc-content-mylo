import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "048",
  name: {
    en: "Ataque de Anibal",
    es: "Ataque de Anibal",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "royal",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Destruye uno de tus Aliados de raza Héroe, y tu oponente debe botar 6 cartas.",
  flavorText:
    "Teme pequeño romano, Cartago tiene un héroe, y viene a aplastar tus pequeños sueños.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "destroy",
          amount: 1,
          target: {
            side: "own",
            area: "single",
            lineage: "hero",
            flags: [],
            kindFlags: ["Ally"],
          },
        },
        {
          kind: "mill-opponent",
          amount: 6,
        },
      ],
    },
  ],
  source: {
    recordId: 8841,
    torSlug: "ataque_de_anibal",
    catalogueName: "ataque de anibal",
  },
} satisfies IMyloCardEntry;
