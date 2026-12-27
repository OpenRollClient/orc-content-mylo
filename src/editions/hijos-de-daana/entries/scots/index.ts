import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "187",
  name: {
    en: "Scots",
    es: "Scots",
  },
  kind: "ally",
  lineage: "defender",
  rarity: "vassal",
  cost: 2,
  force: 4,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs: "Scots sólo puede bloquear.",
  flavorText:
    "Bien, si es que el enemigo ha de superarnos en número, nosotros hemos de superarlos en fuerza.",
  rules: {
    flags: ["BlockOnly"],
  },
  behavior: [],
  source: {
    recordId: 9044,
    torSlug: "scots",
    catalogueName: "scots",
  },
} satisfies IMyloCardEntry;
