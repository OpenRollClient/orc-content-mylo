import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "019",
  name: {
    en: "Laegerie",
    es: "Laegerie",
  },
  kind: "ally",
  lineage: "shadow",
  rarity: "royal",
  cost: 3,
  force: 3,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En respuesta a que Laegerie sea bloqueado por un Aliado de raza Héroe u Olímpico, Laegerie duplica su fuerza.",
  flavorText:
    "El poderoso gigante acabará con cualquiera que se le oponga, no importa si se trata de un héroe, o de un dios.",
  behavior: [],
  deferredReason:
    "Trigger.WasBlocked does not pass the blocking Ally to triggerFilter to gate on Hero or Olympian blockers.",
  source: {
    recordId: 8876,
    torSlug: "laegerie",
    catalogueName: "laegerie",
  },
} satisfies IMyloCardEntry;
