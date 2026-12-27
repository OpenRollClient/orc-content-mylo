import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "125",
  name: {
    en: "Gnam-Gnam",
    es: "Gnam-Gnam",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "courtier",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Destruye uno de tus Aliados para Anular una carta oponente que no sea Oro que tenga un coste e igual o inferior al coste del Aliado destruido.",
  flavorText:
    "Sí, querida reina, somos los asesinos. Probaremos tu carne, probaremos tu poder, tu riqueza. Seremos amos de tu alma...¡ja, ja, ja... Somos el miedo encarnado!.",
  behavior: [],
  deferredReason:
    "Requires comparing the pending opposing card cost against the dynamically sacrificed own Ally Gold cost.",
  source: {
    recordId: 1873,
    torSlug: "gnam-gnam",
    catalogueName: "gnam-gnam",
  },
} satisfies IMyloCardEntry;
