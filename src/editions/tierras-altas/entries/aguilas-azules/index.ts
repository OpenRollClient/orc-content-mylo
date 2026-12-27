import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "354",
  name: {
    en: "Aguilas Azules",
    es: "Aguilas Azules",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "vassal",
  cost: 4,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En respuesta a que todos tus aliados sean declarados atacantes, ganan 1 a la fuerza.",
  flavorText:
    "Los animales sagrados atacaran a las sombras, aun a costa de su propia vida.",
  behavior: [],
  deferredReason:
    "AttackDeclaration response window only opens for the defending seat, not the attacking player declaring all own Allies as attackers.",
  source: {
    recordId: 9211,
    torSlug: "aguilas_azules",
    catalogueName: "aguilas azules",
  },
} satisfies IMyloCardEntry;
