import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "006",
  name: {
    en: "Poseidon",
    es: "Poseidon",
  },
  kind: "ally",
  lineage: "olympian",
  rarity: "royal",
  cost: 4,
  force: 3,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En respuesta a declarar a Poseidón atacante, debes elegir que Poseidón sea imbloqueable o que sea bloqueado por un Aliado oponente a tu elección.",
  flavorText:
    "El señor del mar es también un dios de temer, sigue sus designios o paga.",
  behavior: [],
  deferredReason:
    "Mode 1 (Unblockable) is supported, but Mode 2 requires choosing a specific opposing Ally as forced blocker of Poseidon (ForceBlock removes blocks rather than assigning one).",
  source: {
    recordId: 1518,
    torSlug: "poseidon",
    catalogueName: "poseidon",
  },
} satisfies IMyloCardEntry;
