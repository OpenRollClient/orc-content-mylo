import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "361",
  name: {
    en: "Mandoble de Tifon",
    es: "Mandoble de Tifon",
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
    "El portador de Mandoble de Tifón gana 2 a la fuerza cuando ataca. Si el portador de Mandoble de Tifón ataca y no es destruido, barájalo en el Mazo Castillo en la Fase Final.",
  flavorText:
    "Los griegos igualaron a Tifón con Seth y construyeron esta preciosa arma, que acabaría con la vida de diez mil invasores.",
  behavior: [],
  deferredReason:
    "Requires a BearerOnly target flag on MoveCard to shuffle specifically the surviving attacking bearer into Castle at EndTurn.",
  source: {
    recordId: 9348,
    torSlug: "mandoble_de_tifon",
    catalogueName: "mandoble de tifon",
  },
} satisfies IMyloCardEntry;
