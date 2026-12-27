import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "217",
  name: {
    en: "Poisoned Darts",
    es: "Dardos Envenenados",
  },
  kind: "weapon",
  lineage: "none",
  rarity: "vassal",
  cost: 1,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["weapon-attachment", "modify-force"],
  abilityNotes: ["In your vigil, permanently reduce the bearer's Force by 1."],
  abilityTextEs:
    "En tu fase de vigilia, su portador gana - 1 a la fuerza permanentemente.",
  flavorText:
    "Los Pictos envenenan sus saetas, es la única forma de hacer efectivo su ataque.",
  rules: {
    combatFlags: ["AllowOpposingEquip"],
  },
  behavior: [
    {
      trigger: "activate",
      goldCost: 0,
      operations: [
        {
          kind: "increase-bearer-force",
          amount: -1,
          duration: "permanent",
        },
      ],
      usesPerTurn: 1,
      condition: {
        kind: "during-vigil",
      },
    },
  ],
  original: {
    kind: "totem",
    printedKeywords: [],
  },
  source: {
    recordId: 1493,
    torSlug: "dardos-envenenados",
    catalogueName: "dardos envenenados",
    unityArtworkId: 617,
  },
} satisfies IMyloCardEntry;
