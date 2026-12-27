import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "124",
  name: {
    en: "Entrenamiento Espartano",
    es: "Entrenamiento Espartano",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "courtier",
  cost: 2,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En respuesta a declarar tu bloqueo, agrupa un Aliado y puedes declararlo bloqueador.",
  flavorText: "Sólo los mejores serán llamados a defender la ciudad.",
  behavior: [],
  deferredReason:
    "Requires playing a Talisman during Phase.Block declaration to regroup an Ally and immediately declare it as blocker.",
  source: {
    recordId: 1636,
    torSlug: "entrenamiento-espartano",
    catalogueName: "entrenamiento espartano",
  },
} satisfies IMyloCardEntry;
