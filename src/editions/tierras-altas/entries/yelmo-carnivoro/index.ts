import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "277",
  name: {
    en: "Yelmo Carnivoro",
    es: "Yelmo Carnivoro",
  },
  kind: "weapon",
  lineage: "none",
  rarity: "royal",
  cost: 2,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "El portador de Yelmo Carnívoro gana tanta fuerza como cartas tengas en tu Zona de Destierro, hasta un máximo de 4.",
  flavorText:
    "El yelmo que portó el último príncipe Fomor fue recogido por un dios aún más siniestro, el mismo Bronm.",
  rules: {
    forceModifiers: [
      {
        amount: 1,
        condition: "bearer-per-own-zone-card",
        lineage: "none",
        zones: ["Banished"],
        cap: 4,
      },
    ],
  },
  behavior: [],
  source: {
    recordId: 9134,
    torSlug: "yelmo_carnivoro",
    catalogueName: "yelmo carnivoro",
  },
} satisfies IMyloCardEntry;
