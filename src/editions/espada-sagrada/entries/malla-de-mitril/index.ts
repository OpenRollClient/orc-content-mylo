import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "070",
  name: {
    en: "Mithril Mail",
    es: "Malla de Mitril",
  },
  kind: "weapon",
  lineage: "none",
  rarity: "royal",
  cost: 4,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["weapon-attachment", "modify-force", "protection"],
  abilityNotes: [
    "Only a Dragon can carry this Weapon.",
    "The bearer gains 2 Force and cannot be destroyed by Talismans.",
  ],
  abilityTextEs:
    "Sólo puede ser portada por un Dragón. Gana + 2 a la fuerza y no puede ser destruido por Talismanes.",
  flavorText:
    "Impenetrable, irrompible, esperemos que su dueño también sea incorruptible.",
  rules: {
    equipGate: {
      lineage: "dragon",
    },
    flags: ["BearerTalismanProtected"],
    forceModifiers: [
      {
        condition: "bearer",
        amount: 2,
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
    recordId: 1346,
    torSlug: "malla-de-mitril",
    catalogueName: "malla de mitril",
    unityArtworkId: 470,
  },
} satisfies IMyloCardEntry;
