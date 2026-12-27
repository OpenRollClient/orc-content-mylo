import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "005",
  name: {
    en: "Torre de Campaña",
    es: "Torre de Campaña",
  },
  kind: "weapon",
  lineage: "none",
  rarity: "royal",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "El portador de torre de Campaña se considera imbloqueable. Después de atacar, este aliado es barajado en el Mazo Castillo y el Arma es destruida.",
  flavorText:
    "El arma perfecta para invadir las inmensas fortalezas de oriente.",
  behavior: [],
  deferredReason:
    "BearerUnblockable is supported, but shuffling specifically the Weapon bearer into Castle and destroying this Weapon after the bearer attacks requires a BearerOnly target selector.",
  source: {
    recordId: 8734,
    torSlug: "torre_de_campana",
    catalogueName: "torre de campaa",
  },
} satisfies IMyloCardEntry;
