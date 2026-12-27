import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "198",
  name: {
    en: "Alkyon",
    es: "Alkyon",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "vassal",
  cost: 2,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Sólo por este turno, un Aliado que no puede atacar será declarado atacante.",
  flavorText:
    "Originalmente una bella princesa, transformada en ave por los egoístas señores de Olimpo.",
  behavior: [],
  deferredReason:
    "Operation.RemoveFlags is permanent rather than turn-scoped, and TargetFlags cannot filter specifically to Allies that currently cannot attack.",
  source: {
    recordId: 1710,
    torSlug: "alkyon",
    catalogueName: "alkyon",
  },
} satisfies IMyloCardEntry;
