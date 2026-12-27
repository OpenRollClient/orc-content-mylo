import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "294",
  name: {
    en: "Carroñeros",
    es: "Carroñeros",
  },
  kind: "ally",
  lineage: "shadow",
  rarity: "courtier",
  cost: 3,
  force: 1,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "El Aliado que sea bloqueado por Carroñeros debe ser desterrado en la Fase Final.",
  flavorText:
    "Después de atacar el sur, el mar de maldad volvió sus ojos a la Irlanda, ahí se enfrentaría a un ejército de hombres y dioses.",
  behavior: [],
  deferredReason:
    "Schedules the specific opposing attacker blocked by Carroñeros to be banished at End of Turn (Trigger.Block does not bind the blocked attacker and no schedule-banish-other op exists).",
  source: {
    recordId: 9151,
    torSlug: "carroneros",
    catalogueName: "carroeros",
  },
} satisfies IMyloCardEntry;
