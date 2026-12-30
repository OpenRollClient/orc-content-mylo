import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "021",
  name: {
    en: "Paris",
    es: "Paris",
  },
  kind: "ally",
  lineage: "hero",
  rarity: "royal",
  cost: 2,
  force: 1,
  printedKeywords: [],
  abilityFamilies: ["modify-force"],
  abilityNotes: ["While in play, grant one Force to other friendly attackers."],
  abilityTextEs:
    "En Guerra de Talismánes, si Paris es declarado atacante, todos los Aliados que lo acompañan ganan 1 a la fuerza hasta el final del turno.",
  flavorText: "El joven heroe inspira a su pueblo, tiempos de guerra se aproximan.",
  rules: {
    auras: [{ side: "own", kindFlags: ["Ally"], zones: ["Attack"], excludeSelf: 1, forceDelta: 1 }],
  },
  source: {
    recordId: 1533,
    torSlug: "paris",
    catalogueName: "paris",
  },
} satisfies IMyloCardEntry;
