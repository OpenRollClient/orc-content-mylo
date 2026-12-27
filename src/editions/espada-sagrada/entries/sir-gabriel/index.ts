import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "077",
  name: {
    en: "Sir Gabriel",
    es: "Sir Gabriel",
  },
  kind: "ally",
  lineage: "knight",
  rarity: "courtier",
  cost: 2,
  force: 1,
  printedKeywords: [],
  abilityFamilies: ["modify-force"],
  abilityNotes: ["Gabriel gains 1 Force for each card in your banished zone."],
  abilityTextEs:
    "Sir Gabriel gana + 1 a la fuerza, por cada carta que tengas en tu zona de destierro.",
  flavorText:
    "Cuando el alma percibe un ángel. Las lágrimas se suavizan. El dolor acumulado se abre a las fronteras del olvido.",
  rules: {
    forceModifiers: [
      {
        condition: "self-per-own-zone-card",
        amount: 1,
        lineage: "none",
        zones: ["Banished"],
      },
    ],
  },
  behavior: [],
  source: {
    recordId: 1353,
    torSlug: "sir-gabriel",
    catalogueName: "sir gabriel",
    unityArtworkId: 477,
  },
} satisfies IMyloCardEntry;
