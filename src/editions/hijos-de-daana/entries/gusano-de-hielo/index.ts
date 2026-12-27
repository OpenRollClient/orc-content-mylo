import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "099",
  name: {
    en: "Gusano de Hielo",
    es: "Gusano de Hielo",
  },
  kind: "ally",
  lineage: "shadow",
  rarity: "courtier",
  cost: 4,
  force: 5,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Gusano de Hielo no puede ser declarado atacante. Gusano de Hielo puede bloquear más de un Aliado hasta agotar su fuerza.",
  flavorText:
    "Escondidos en la nieve, estos monstruos se tragarían un soldado con todo y armadura.",
  behavior: [],
  deferredReason:
    "CanBlockMultiple resolves each blocked attacker against full Force rather than dividing/exhausting Gusano de Hielo Force across attackers.",
  source: {
    recordId: 8956,
    torSlug: "gusano_de_hielo",
    catalogueName: "gusano de hielo",
  },
} satisfies IMyloCardEntry;
