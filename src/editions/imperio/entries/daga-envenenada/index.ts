import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "037",
  name: {
    en: "Daga Envenenada",
    es: "Daga Envenenada",
  },
  kind: "weapon",
  lineage: "none",
  rarity: "vassal",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "El portador de Daga Envenenada no puede ser declarado atacante o bloqueador a menos que pagues 2 Oros.",
  flavorText: "Si el poder corrompe, el poder absoluto corrompe absolutamente.",
  rules: {
    bearer: {
      attackGold: 2,
      blockGold: 2,
    },
  },
  behavior: [],
  source: {
    recordId: 8830,
    torSlug: "daga_envenenada",
    catalogueName: "daga envenenada",
  },
} satisfies IMyloCardEntry;
