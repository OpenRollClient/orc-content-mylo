import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "083",
  name: {
    en: "Hefestos",
    es: "Hefestos",
  },
  kind: "ally",
  lineage: "olympian",
  rarity: "courtier",
  cost: 4,
  force: 1,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs: "Si Hefestos porta Martillo de Hefestos gana 2 a la fuerza.",
  flavorText:
    "El más horrible de los dioses está enamorado de la preciosa Afrodita.",
  behavior: [],
  deferredReason:
    "Requires checking whether Hefestos specifically bears named Weapon Martillo de Hefestos (HasAttachedWeapon has no cardNameKey filter and SelfIfControlsNamed matches any Ally bearing it).",
  source: {
    recordId: 1595,
    torSlug: "hefestos",
    catalogueName: "hefestos",
  },
} satisfies IMyloCardEntry;
