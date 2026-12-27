import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "033",
  name: {
    en: "Escudo Templario",
    es: "Escudo Templario",
  },
  kind: "weapon",
  lineage: "none",
  rarity: "courtier",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "El portador de Escudo Templario puede bloquear a más de un aliado oponente hasta agotar su fuerza.",
  flavorText:
    "Juro proteger al débil, vivir una vida honesta, hacer de la justicia mi vida.",
  behavior: [],
  deferredReason:
    "Requires force-exhaustion multi-blocking (blocking attackers up to bearer Force budget); CanBlockMultiple resolves each block independently against full bearer Force.",
  source: {
    recordId: 8762,
    torSlug: "escudo_templario",
    catalogueName: "escudo templario",
  },
} satisfies IMyloCardEntry;
