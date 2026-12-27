import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "022",
  name: {
    en: "Ivanhoe",
    es: "Ivanhoe",
  },
  kind: "ally",
  lineage: "knight",
  rarity: "courtier",
  cost: 4,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "El Aliado que bloquee a Ivanhoe es destruido al final del turno.",
  flavorText:
    "El sajón sueña con volver a sus tierras y ver los azules ojos de su amada, aunque sabe que carga con el peso del destierro.",
  behavior: [],
  deferredReason:
    "Trigger.WasBlocked fires without passing the blocking Ally card reference needed to schedule that specific blocker for end-of-turn destruction.",
  source: {
    recordId: 8751,
    torSlug: "ivanhoe",
    catalogueName: "ivanhoe",
  },
} satisfies IMyloCardEntry;
