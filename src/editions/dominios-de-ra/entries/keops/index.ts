import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "024",
  name: {
    en: "Keops",
    es: "Keops",
  },
  kind: "ally",
  lineage: "pharaoh",
  rarity: "royal",
  cost: 2,
  force: 2,
  printedKeywords: ["Unblockable"],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Mientras Keops esté en tu Línea de Ataque, el coste de tus Tótem se reduce en 1. Keops es Imbloqueable.",
  flavorText:
    "La gran pirámide te recuerda, hermano. Espero que tu espíritu se encuentre en la tierra de los grandes faraones.",
  behavior: [],
  deferredReason:
    "Requires a condition-gated cost modifier reducing own Totem costs strictly while Keops is in the Attack line.",
  source: {
    recordId: 1772,
    torSlug: "keops",
    catalogueName: "keops",
  },
} satisfies IMyloCardEntry;
