import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "008",
  name: {
    en: "Apolo",
    es: "Apolo",
  },
  kind: "ally",
  lineage: "olympian",
  rarity: "royal",
  cost: 4,
  force: 3,
  printedKeywords: [],
  abilityFamilies: ["restrict-actions", "modify-force"],
  abilityNotes: ["Only opposing Allies lose Force modifiers."],
  abilityTextEs:
    "Cuando Apolo entra en juego, se cancelan todos los modificadores a la fuerza. Mientras Apolo esté en juego, no se podrán jugar ni activar modificadores a la fuerza.",
  flavorText: "Tuyos son los dones de la juventud, la canción y la belleza.",
  rules: {
    auras: [{ side: "opposing", kindFlags: ["Ally"], ignoreForce: 1, preventForceEffects: 1 }],
  },
  source: {
    recordId: 1520,
    torSlug: "apolo",
    catalogueName: "apolo",
  },
} satisfies IMyloCardEntry;
