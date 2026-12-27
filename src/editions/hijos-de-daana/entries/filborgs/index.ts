import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "020",
  name: {
    en: "Filborgs",
    es: "Filborgs",
  },
  kind: "ally",
  lineage: "shadow",
  rarity: "royal",
  cost: 3,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Mientras Filborgs esté en juego, no se pueden jugar ni activar habilidades de anulación.",
  flavorText:
    "Aliados de los fomores, estos gigantes velarán por que los humanos no creen una civilización estable.",
  behavior: [],
  deferredReason:
    "Needs global anti-counter restriction preventing counter plays and counter activations across Hand and play without blocking non-counter responses.",
  source: {
    recordId: 8877,
    torSlug: "filborgs",
    catalogueName: "filborgs",
  },
} satisfies IMyloCardEntry;
