import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "174",
  name: {
    en: "Cerbero",
    es: "Cerbero",
  },
  kind: "ally",
  lineage: "titan",
  rarity: "vassal",
  cost: 2,
  force: 4,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs: "Cerbero sólo puede bloquear y no puede portar armas.",
  flavorText:
    "El perro de los avernos, hijo de Equidna. Es el encargado de custodiar los infiernos, nadie escapará.",
  rules: {
    flags: ["BlockOnly"],
    auras: [{ side: "own", protectGraveyardFromBanish: 1 }],
  },
  source: {
    recordId: 1686,
    torSlug: "cerbero",
    catalogueName: "cerbero",
  },
} satisfies IMyloCardEntry;
