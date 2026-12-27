import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "163",
  name: {
    en: "Ainseil",
    es: "Ainseil",
  },
  kind: "ally",
  lineage: "shadow",
  rarity: "vassal",
  cost: 4,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "El Aliado oponente que bloquee a Ainseil pierde 1 a la fuerza.",
  flavorText:
    "Un pequeño vampiro entrará a tu casa y si no estás dormido has de pagar tu atrevimiento.",
  behavior: [],
  deferredReason:
    "Trigger.WasBlocked does not bind the blocking Ally as target for ModifyTurnForce(-1).",
  source: {
    recordId: 9020,
    torSlug: "ainseil",
    catalogueName: "ainseil",
  },
} satisfies IMyloCardEntry;
