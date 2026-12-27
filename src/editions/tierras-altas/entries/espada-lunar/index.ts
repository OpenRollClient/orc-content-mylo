import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "273",
  name: {
    en: "Espada Lunar",
    es: "Espada Lunar",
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
    "Mientras Espada Lunar esté en juego, destierra cualquier carta que entre en juego sin que se haya pagado su coste.",
  flavorText:
    "Te he dado este don para que crees algo hermoso en mi nombre, no la utilices si no es para defender lo que es justo.",
  behavior: [],
  deferredReason:
    "Trigger.OtherEnters is supported, but IMyloDuelCardFilterConfig has no entered-without-paying-cost predicate.",
  source: {
    recordId: 9130,
    torSlug: "espada_lunar",
    catalogueName: "espada lunar",
  },
} satisfies IMyloCardEntry;
