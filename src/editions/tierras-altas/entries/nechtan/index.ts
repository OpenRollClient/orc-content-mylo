import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "286",
  name: {
    en: "Nechtan",
    es: "Nechtan",
  },
  kind: "ally",
  lineage: "challenger",
  rarity: "courtier",
  cost: 3,
  force: 1,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En respuesta a que tu oponente utilice una habilidad de carta para ver tu Mano, puedes destruir a Nechtan para Anular o Destruir esa carta.",
  flavorText:
    "Su misión es custodiar la fuente del conocimiento de las garras del mal, aunque esto le cueste su existencia inmortal.",
  behavior: [],
  deferredReason:
    "Response triggered specifically when opponent uses an ability to look at controller Hand (no hand-inspection response filter in DSL).",
  source: {
    recordId: 9143,
    torSlug: "nechtan",
    catalogueName: "nechtan",
  },
} satisfies IMyloCardEntry;
