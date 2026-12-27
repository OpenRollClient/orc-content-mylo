import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "064",
  name: {
    en: "Casco de Hades",
    es: "Casco de Hades",
  },
  kind: "weapon",
  lineage: "none",
  rarity: "royal",
  cost: 3,
  force: null,
  printedKeywords: ["Unique"],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En respuesta a declarar tu ataque, si el portador de Casco de Hades no es declarado atacante, tu oponente debe botar tantas cartas como fuerza tenga el portador. Carta única.",
  flavorText: "Con él serás invisible, aun ante los ojos de los mismos dioses.",
  behavior: [],
  deferredReason:
    "DynamicAmount.BearerForce is supported, but ConditionKind has no BearerInDefense check (SourceInDefense evaluates the Weapon Attached zone rather than its bearer zone).",
  source: {
    recordId: 1576,
    torSlug: "casco-de-hades",
    catalogueName: "casco de hades",
  },
} satisfies IMyloCardEntry;
