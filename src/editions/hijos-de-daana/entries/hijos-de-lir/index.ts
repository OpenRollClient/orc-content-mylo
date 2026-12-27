import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "043",
  name: {
    en: "Hijos de Lir",
    es: "Hijos de Lir",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "royal",
  cost: 4,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En respuesta a que uno de tus Aliados sea destruido, juega Hijos de Lir para que tu oponente bote tantas cartas como fuerza tenga el Aliado destruido.",
  flavorText:
    "El dolor de Lir casi destruyó Tier-na-Oge, ya que sus hijos fueron desterrados y transformados en cisnes.",
  behavior: [],
  deferredReason:
    "Needs ResponsePlay(Destruction) to populate context.destroyedForce from the pending destroyed Ally for MillOpponentByDestroyedForce.",
  source: {
    recordId: 8900,
    torSlug: "hijos_de_lir",
    catalogueName: "hijos de lir",
  },
} satisfies IMyloCardEntry;
