import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "065",
  name: {
    en: "Gae Bolga",
    es: "Gae Bolga",
  },
  kind: "weapon",
  lineage: "none",
  rarity: "royal",
  cost: 2,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Gae Bolga sólo puede ser portada por Cuchulain. Su portador gana 2 a la fuerza y puede portar 1 Arma extra.",
  flavorText:
    "El arma de Cuchulain, una vez que atraviesa a un enemigo destroza hasta su sistema nervioso.",
  behavior: [],
  deferredReason:
    "Needs named-bearer equipGate restricting attachment to Cuchulain (IMyloDuelEquipGate only supports lineage).",
  source: {
    recordId: 8922,
    torSlug: "gae_bolga",
    catalogueName: "gae bolga",
  },
} satisfies IMyloCardEntry;
