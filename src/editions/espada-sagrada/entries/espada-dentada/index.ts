import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "143",
  name: {
    en: "Serrated Sword",
    es: "Espada Dentada",
  },
  kind: "weapon",
  lineage: "none",
  rarity: "courtier",
  cost: 2,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["weapon-attachment", "modify-force"],
  abilityNotes: [
    "Give the bearer 2 Force if it is a Dragon or 1 Force otherwise.",
  ],
  abilityTextEs:
    "Si su portador es un Dragón, gana + 2 a la fuerza. Si su portador no es un Dragón, gana + 1 a la fuerza.",
  flavorText:
    "La espada preferida de los poderosos guerreros Pictos, efectiva, aunque con poco honor en ella.",
  rules: {
    forceModifiers: [
      {
        condition: "bearer",
        amount: 1,
        lineage: "none",
      },
      {
        condition: "bearer-lineage",
        amount: 1,
        lineage: "dragon",
      },
    ],
  },
  behavior: [],
  source: {
    recordId: 1419,
    torSlug: "espada-dentada",
    catalogueName: "espada dentada",
    unityArtworkId: 543,
  },
} satisfies IMyloCardEntry;
