import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "200",
  name: {
    en: "Sept",
    es: "Sept",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "vassal",
  cost: 2,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En respuesta a un ataque oponente, debes descartar una carta por cada Aliado atacante para cancelar ese ataque.",
  flavorText:
    "Cuando Horus se transforma en Sept sabrás por qué la lucha con el mal nunca acaba. Incluso la luz del sol tiene sus garras.",
  behavior: [],
  deferredReason:
    "Requires a dynamic DiscardHand cost equal to TotalAttackerCount to cancel the attack.",
  source: {
    recordId: 1948,
    torSlug: "sept",
    catalogueName: "sept",
  },
} satisfies IMyloCardEntry;
