import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "318",
  name: {
    en: "Sigian Dubh",
    es: "Sigian Dubh",
  },
  kind: "weapon",
  lineage: "none",
  rarity: "courtier",
  cost: 4,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "El portador de Sigian Dubh gana 1 a la fuerza. El Aliado que bloquee al portador de Sigian Dubh debe ser destruido en la Fase Final.",
  flavorText:
    "La daga ha cortado la carne de muchos reyes, te aseguro que no tendrá piedad contigo.",
  behavior: [],
  deferredReason:
    "Trigger.WasBlocked does not fire on attached Weapons or bind the blocker, and no schedule-destroy-other operation exists.",
  source: {
    recordId: 9175,
    torSlug: "sigian_dubh",
    catalogueName: "sigian dubh",
  },
} satisfies IMyloCardEntry;
