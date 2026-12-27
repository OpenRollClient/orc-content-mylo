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
  behavior: [],
  deferredReason:
    "Force modifier cap is supported, but EMyloDuelForceCondition has no BearerPerOwnZoneCard condition for counting own Banished cards.",
  source: {
    recordId: 9134,
    torSlug: "yelmo_carnivoro",
    catalogueName: "yelmo carnivoro",
  },
} satisfies IMyloCardEntry;
