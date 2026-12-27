import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "012",
  name: {
    en: "Ares",
    es: "Ares",
  },
  kind: "ally",
  lineage: "olympian",
  rarity: "royal",
  cost: 4,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En Guerra de Talismánes, puedes pagar 3 de oro para cancelar el ataque o bloqueo oponente.",
  flavorText:
    "El dios de la guerra juega con sus mortales, mientras se levantan los perros de la guerra.",
  behavior: [],
  deferredReason:
    "Requires cancelling an already-declared opposing attack or block during Talisman War (Phase.Response); CancelAbilityOrAttack only acts inside an open ResponseWindow.",
  source: {
    recordId: 1524,
    torSlug: "ares",
    catalogueName: "ares",
  },
} satisfies IMyloCardEntry;
