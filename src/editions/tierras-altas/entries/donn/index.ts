import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "285",
  name: {
    en: "Donn",
    es: "Donn",
  },
  kind: "ally",
  lineage: "challenger",
  rarity: "courtier",
  cost: 3,
  force: 0,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Donn tiene fuerza igual al número de Talismanes que haya en tu Cementerio.",
  flavorText:
    "El oscuro se mueve entre sus jardines nocturnos, presiente un destino nefasto, ¿quién perturba al señor de la penumbra?.",
  rules: {
    forceModifiers: [
      {
        condition: "self-per-own-zone-card",
        amount: 1,
        lineage: "none",
        zones: ["Graveyard"],
        kindFlags: ["Talisman"],
      },
    ],
  },
  behavior: [],
  source: {
    recordId: 9142,
    torSlug: "donn",
    catalogueName: "donn",
  },
} satisfies IMyloCardEntry;
