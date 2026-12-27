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
  behavior: [
    {
      trigger: "free-entry",
      goldCost: 0,
      operations: [
        {
          kind: "banish",
          amount: 1,
          binding: "event-card",
          target: {
            side: "any",
            area: "single",
            lineage: "none",
            flags: ["IncludeGold"],
          },
        },
      ],
    },
  ],
  source: {
    recordId: 9130,
    torSlug: "espada_lunar",
    catalogueName: "espada lunar",
  },
} satisfies IMyloCardEntry;
