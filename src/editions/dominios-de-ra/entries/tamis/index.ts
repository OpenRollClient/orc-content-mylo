import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "087",
  name: {
    en: "Tamis",
    es: "Tamis",
  },
  kind: "ally",
  lineage: "pharaoh",
  rarity: "courtier",
  cost: 1,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Si Tamis es declarado atacante, gana 2 a la fuerza. Si hace daño al Mazo Castillo oponente, tú recibes el mismo daño.",
  flavorText:
    "La gran guerrera y esposa de Djoser. Su poder aniquilará a hombres y bestias por igual. No habrán oscuros brazos que la detengan.",
  behavior: [],
  deferredReason:
    "Requires milling self dynamically equal to actual combat Castle damage dealt (which differs from SelfForce when blocked).",
  source: {
    recordId: 1835,
    torSlug: "tamis",
    catalogueName: "tamis",
  },
} satisfies IMyloCardEntry;
