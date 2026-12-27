import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "261",
  name: {
    en: "Sacrificio",
    es: "Sacrificio",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "royal",
  cost: 2,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Elige dos de tus Aliados. Destruye uno de ellos para que el otro sea Indestructible por el resto del juego.",
  flavorText:
    "¿Qué es vivir sin gloria? Prefiero brillar en las estrellas, ahí pertenecen los viejos dioses.",
  behavior: [],
  deferredReason:
    "Two-target own-Ally choice destroying one to make the distinct second permanently Indestructible (CostKind.DestroyOwn auto-picks without excluding targetId or opening selection).",
  source: {
    recordId: 9118,
    torSlug: "sacrificio",
    catalogueName: "sacrificio",
  },
} satisfies IMyloCardEntry;
