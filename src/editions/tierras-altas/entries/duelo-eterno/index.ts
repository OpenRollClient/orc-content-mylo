import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "344",
  name: {
    en: "Duelo Eterno",
    es: "Duelo Eterno",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "vassal",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs: "Destrye un Aliado Indestructible de Raza Sombra.",
  flavorText:
    "Diez días duró el duelo entre Eric y el rey picto.Cuando terminó la batalla, no quedaban hombres que celebraran una victoria.",
  behavior: [],
  deferredReason:
    "Destroys specifically an Indestructible Shadow Ally bypassing Indestructible (no target-requires-indestructible filter or destroy-ignores-indestructible flag).",
  source: {
    recordId: 9201,
    torSlug: "duelo_eterno",
    catalogueName: "duelo eterno",
  },
} satisfies IMyloCardEntry;
