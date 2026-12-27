import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "207",
  name: {
    en: "Rodela",
    es: "Rodela",
  },
  kind: "weapon",
  lineage: "none",
  rarity: "vassal",
  cost: 2,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs: "El portador de Rodela gana 1 a la fuerza.",
  flavorText:
    "Protege tu cuerpo, mientras tú proteges al pueblo, sin embargo…¿quién cuida tu alma?.",
  rules: {
    forceModifiers: [
      {
        condition: "bearer",
        amount: 1,
        lineage: "none",
      },
    ],
  },
  behavior: [],
  source: {
    recordId: 9064,
    torSlug: "rodela",
    catalogueName: "rodela",
  },
} satisfies IMyloCardEntry;
