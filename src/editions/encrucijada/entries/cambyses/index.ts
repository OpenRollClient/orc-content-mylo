import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "285",
  name: {
    en: "Cambyses",
    es: "Cambyses",
  },
  kind: "ally",
  lineage: "pharaoh",
  rarity: "courtier",
  cost: 4,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs: "Cambyses gana 2 a la fuerza por cada Arma en juego.",
  flavorText:
    "El cruel persa dominó con garra de acero, pero la locura consumió su mente. Nadie puede imponerse en Egipto sin ser devorado por sus espectros.",
  rules: {
    forceModifiers: [
      {
        condition: "self-per-own-zone-card",
        amount: 2,
        lineage: "none",
        zones: ["Support", "Attached"],
        kindFlags: ["Weapon"],
      },
      {
        condition: "self-per-opposing-zone-card",
        amount: 2,
        lineage: "none",
        zones: ["Support", "Attached"],
        kindFlags: ["Weapon"],
      },
    ],
  },
  behavior: [],
  source: {
    recordId: 9272,
    torSlug: "cambyses",
    catalogueName: "cambyses",
  },
} satisfies IMyloCardEntry;
