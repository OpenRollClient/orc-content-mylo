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
  printedKeywords: ["Unique"],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "MacDa Tho es Indestructible e Indesterrable. Mientras esté en tu Línea de Defensa, cada Aliado atacante que no sea bloqueado, tiene 1 de fuerza. Carta Única.",
  flavorText:
    "Leinsister era su supuesto reino, pero en realidad era un príncipe del mundo de los espíritus.",
  behavior: [],
  deferredReason:
    "Defense-line-only combat aura setting unblocked attacking Allies force to exactly 1 (no unblocked-attacker selector or continuous set-force aura).",
  source: {
    recordId: 9100,
    torSlug: "macda_tho",
    catalogueName: "macda tho",
  },
} satisfies IMyloCardEntry;
