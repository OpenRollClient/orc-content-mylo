import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "101",
  name: {
    en: "Dagi",
    es: "Dagi",
  },
  kind: "ally",
  lineage: "priest",
  rarity: "courtier",
  cost: 2,
  force: 2,
  printedKeywords: ["Indestructible"],
  abilityFamilies: ["banish"],
  abilityNotes: [
    "Relatos de Dominios de Ra. Indestructible. Optional entry removal capped by friendly Totems.",
  ],
  abilityTextEs:
    "Cuando Dagi entra en juego, nombra un Aliado en juego. Mientras Dagi esté en tu Línea de Defensa, el Aliado nombrado es Indestructible.",
  flavorText:
    "Mi nombre significa poder. No dudes que estoy dispuesto a demostrarte porque los sacerdotes me bautizaron así.",
  rules: { flags: ["Indestructible"] },
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "banish",
          amount: 1,
          select: 1,
          optional: 1,
          minCount: 0,
          maxCount: 1,
          target: {
            side: "opposing",
            area: "single",
            lineage: "none",
            flags: [],
            kindFlags: ["AnyNonGold"],
            maxCostByOwnTotems: 1,
          },
        },
      ],
    },
  ],
  source: {
    recordId: 1849,
    torSlug: "dagi",
    catalogueName: "dagi",
  },
} satisfies IMyloCardEntry;
