import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "243",
  name: {
    en: "Macda Tho",
    es: "Macda Tho",
  },
  kind: "ally",
  lineage: "challenger",
  rarity: "royal",
  cost: 3,
  force: 2,
  printedKeywords: ["Unique", "Indestructible", "Unbanishable"],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "MacDa Tho es Indestructible e Indesterrable. Mientras esté en tu Línea de Defensa, cada Aliado atacante que no sea bloqueado, tiene 1 de fuerza. Carta Única.",
  flavorText:
    "Leinsister era su supuesto reino, pero en realidad era un príncipe del mundo de los espíritus.",
  rules: {
    flags: ["Unique", "Indestructible", "Unbanishable"],
    auras: [
      {
        side: "any",
        kindFlags: ["Ally"],
        unblockedOnly: 1,
        condition: {
          kind: "source-in-defense",
        },
        setForce: 1,
      },
    ],
  },
  source: {
    recordId: 9100,
    torSlug: "macda_tho",
    catalogueName: "macda tho",
  },
} satisfies IMyloCardEntry;
