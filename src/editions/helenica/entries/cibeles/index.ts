import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "165",
  name: {
    en: "Cibeles",
    es: "Cibeles",
  },
  kind: "ally",
  lineage: "olympian",
  rarity: "vassal",
  cost: 3,
  force: 1,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Cuando Cibeles entra en juego, nombra un Aliado oponente. Este Aliado deberá atacar el próximo turno o volver a la mano.",
  flavorText:
    "Casta, pura, la transparente diosa castigará con ira a cualquiera que no siga sus órdenes.",
  behavior: [],
  deferredReason:
    "Requires marking an opposing Ally with a next-turn must-attack-or-return-to-hand conditional delayed obligation.",
  source: {
    recordId: 1677,
    torSlug: "cibeles",
    catalogueName: "cibeles",
  },
} satisfies IMyloCardEntry;
