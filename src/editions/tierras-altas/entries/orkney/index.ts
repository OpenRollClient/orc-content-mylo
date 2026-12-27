import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "272",
  name: {
    en: "Orkney",
    es: "Orkney",
  },
  kind: "totem",
  lineage: "none",
  rarity: "royal",
  cost: 4,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En tu Fase de Vigilia, mientras Orkney esté en juego, nombra una Raza. No se pueden jugar Aliados de esa Raza.",
  flavorText:
    "La isla fortificada de Owen, miles de guerreros nobles nacerían ahí.",
  behavior: [
    {
      trigger: "activate",
      goldCost: 0,
      operations: [
        {
          kind: "choose-mode",
          amount: 1,
          chooseKind: "choose-lineage",
        },
        {
          kind: "apply-aura",
          amount: 1,
          aura: {
            side: "any",
            kindFlags: ["Ally"],
            denyPlays: 1,
          },
          duration: "while-source-in-play",
          useLineage: 1,
        },
      ],
      condition: {
        kind: "during-vigil",
      },
    },
  ],
  source: {
    recordId: 9129,
    torSlug: "orkney",
    catalogueName: "orkney",
  },
} satisfies IMyloCardEntry;
