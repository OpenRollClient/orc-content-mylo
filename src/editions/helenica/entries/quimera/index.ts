import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "106",
  name: {
    en: "Quimera",
    es: "Quimera",
  },
  kind: "ally",
  lineage: "titan",
  rarity: "courtier",
  cost: 4,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Si Quimera hace daño al Mazo Castillo oponente, ese daño se duplica.",
  flavorText:
    "El fuego de los infiernos esta de su lado, nada podrá detenerla.",
  behavior: [],
  rules: {
    castleDamageMultiplier: 2,
  },
  source: {
    recordId: 1618,
    torSlug: "quimera",
    catalogueName: "quimera",
  },
} satisfies IMyloCardEntry;
