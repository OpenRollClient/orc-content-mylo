import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "015",
  name: {
    en: "Mercurio",
    es: "Mercurio",
  },
  kind: "ally",
  lineage: "olympian",
  rarity: "courtier",
  cost: 4,
  force: 3,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En respuesta a declarar tu ataque, puedes pagar 1 Oro para que un Aliado de Raza Héroe sea imbloqueable hasta el final del turno.",
  flavorText:
    "Llama a los romanos por su nombre, guía a los científicos en su obra.",
  behavior: [],
  deferredReason:
    "Requires an attacker-side response window after attack declaration and before Block assignment to pay 1 Gold and make a Hero Ally unblockable.",
  source: {
    recordId: 8808,
    torSlug: "mercurio",
    catalogueName: "mercurio",
  },
} satisfies IMyloCardEntry;
