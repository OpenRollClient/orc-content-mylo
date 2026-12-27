import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "172",
  name: {
    en: "Gusano de Limerick",
    es: "Gusano de Limerick",
  },
  kind: "ally",
  lineage: "shadow",
  rarity: "vassal",
  cost: 3,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs: "Si Gusano de Limerick no es bloqueado duplica su fuerza.",
  flavorText:
    "Un titán custodia los tesoros que Balor dejó atrás, ¿quién retará su inmenso poder?.",
  behavior: [],
  deferredReason:
    "Needs unblocked-attacker trigger before combat damage; WasBlocked fires when blocked and SelfDealsCastleDamage fires after damage.",
  source: {
    recordId: 9029,
    torSlug: "gusano_de_limerick",
    catalogueName: "gusano de limerick",
  },
} satisfies IMyloCardEntry;
