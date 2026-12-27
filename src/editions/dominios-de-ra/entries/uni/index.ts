import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "112",
  name: {
    en: "Uni",
    es: "Uni",
  },
  kind: "ally",
  lineage: "priest",
  rarity: "courtier",
  cost: 4,
  force: 3,
  printedKeywords: ["Unblockable"],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Uni es Imbloqueable. Uni puede bloquear Aliados Imbloqueables.",
  flavorText:
    'Dime, hermano mío, que no has pensado esto: "que la vida no es más que otro sueño, lejos de nuestro control y la verdad se esconde de nuestros ojos, incluso a los del Faraón". Antes de llamarme hereje, debes saber que la esperanza llega acompañada de la escritura.',
  rules: {
    combatFlags: ["CanBlockUnblockable"],
    flags: ["Unblockable"],
  },
  behavior: [],
  source: {
    recordId: 1860,
    torSlug: "uni",
    catalogueName: "uni",
  },
} satisfies IMyloCardEntry;
