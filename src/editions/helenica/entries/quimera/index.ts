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
  deferredReason:
    "SelfDealsCastleDamage does not expose exact overflow damage dealt when blocked (milling SelfForce would over-mill on blocked overflow damage).",
  source: {
    recordId: 1618,
    torSlug: "quimera",
    catalogueName: "quimera",
  },
} satisfies IMyloCardEntry;
