import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "111",
  name: {
    en: "Qaa",
    es: "Qaa",
  },
  kind: "ally",
  lineage: "priest",
  rarity: "courtier",
  cost: 2,
  force: 4,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Qaa no puede ser declarado atacante. Qaa puede bloquear a más de un Aliado hasta agotar su fuerza.",
  flavorText:
    "¿Qué me traes? Cerveza dorada como horas es lo que me debes traer...¡Cantemos, bailemos, juguemos bajo este amable sol!.",
  behavior: [],
  rules: {
    combat: {
      splitBlockForce: 1,
    },
    flags: ["BlockOnly"],
  },
  source: {
    recordId: 1859,
    torSlug: "qaa",
    catalogueName: "qaa",
  },
} satisfies IMyloCardEntry;
