import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "219",
  name: {
    en: "Shortsword",
    es: "Espada Corta",
  },
  kind: "weapon",
  lineage: "none",
  rarity: "vassal",
  cost: 2,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["weapon-attachment", "modify-force"],
  abilityNotes: [
    "The bearer gains 1 Force and may carry an additional Weapon.",
  ],
  abilityTextEs: "Su portador gana + 1 a la fuerza y puede portar otra arma.",
  flavorText:
    "El arma no hace al guerrero, es cierto, pero un acero noble puede salvar un reino.",
  rules: {
    weaponCapacityBonus: 1,
    forceModifiers: [
      {
        condition: "bearer",
        amount: 1,
        lineage: "none",
      },
    ],
  },
  behavior: [],
  original: {
    kind: "totem",
    printedKeywords: [],
  },
  source: {
    recordId: 1495,
    torSlug: "espada-corta",
    catalogueName: "espada corta",
    unityArtworkId: 619,
  },
} satisfies IMyloCardEntry;
