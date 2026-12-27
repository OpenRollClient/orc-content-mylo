import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "041",
  name: {
    en: "Aton",
    es: "Aton",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "royal",
  cost: 0,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Atón no puede ser anulado. Busca una carta de Oro en tu Mazo Castillo y ponla en tu Mano.",
  flavorText:
    "El resplandor de otra era se asoma en el cielo, como el despertar la fe en medio de un desierto inerte.",
  rules: {
    protectionFlags: ["CannotBeCountered"],
  },
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "search-zone",
          amount: 1,
          target: {
            side: "own",
            area: "single",
            lineage: "none",
            flags: ["IncludeGold"],
            zones: ["Castle"],
            kindFlags: ["Gold"],
          },
          fromZones: ["Castle"],
          toZone: "hand",
          minCount: 1,
          maxCount: 1,
        },
      ],
    },
  ],
  source: {
    recordId: 1789,
    torSlug: "aton",
    catalogueName: "aton",
  },
} satisfies IMyloCardEntry;
