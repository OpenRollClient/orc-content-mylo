import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "034",
  name: {
    en: "Lanza de Justa",
    es: "Lanza de Justa",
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
    "En respuesta a finalizar el turno, si el aliado oponente que bloqueó al portador de Lanza de Justa no fue destruido, vuelve a la mano.",
  flavorText:
    "Derribaré contigo a los enemigos que se atrevan a desafiar el honor de mi escudo.",
  behavior: [],
  deferredReason:
    "Requires tracking the specific opposing blocker that blocked the weapon bearer and bouncing it at end of turn if it survived combat.",
  source: {
    recordId: 8763,
    torSlug: "lanza_de_justa",
    catalogueName: "lanza de justa",
  },
} satisfies IMyloCardEntry;
