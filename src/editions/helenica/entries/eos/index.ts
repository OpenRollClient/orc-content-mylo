import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "039",
  name: {
    en: "Eos",
    es: "Eos",
  },
  kind: "ally",
  lineage: "titan",
  rarity: "royal",
  cost: 3,
  force: 2,
  printedKeywords: [],
  abilityFamilies: ["modify-force"],
  abilityNotes: ["Helénica Aniversario #077. Friendly Titans gain one Force while Eos is in play."],
  abilityTextEs: "Cuando Eos entra en juego, tus Aliados de raza Titán ganan 1 a la fuerza.",
  flavorText:
    "La hija más vital de los Titanes, es el amanecer de los tiempos, la esperanza de un mañana mejor.",
  rules: { auras: [{ side: "own", kindFlags: ["Ally"], lineage: "titan", forceDelta: 1 }] },
  source: {
    recordId: 1551,
    torSlug: "eos",
    catalogueName: "eos",
  },
} satisfies IMyloCardEntry;
