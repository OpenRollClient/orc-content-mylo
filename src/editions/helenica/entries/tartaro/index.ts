import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "068",
  name: {
    en: "Tartaro",
    es: "Tartaro",
  },
  kind: "totem",
  lineage: "none",
  rarity: "royal",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["uniqueness", "resource-cost", "banish"],
  abilityNotes: [
    "Helénica Aniversario #094. One per controller. Once per turn spend three Gold to banish a non-Gold in play.",
  ],
  abilityTextEs: "En tu Fase de Vigilia, paga 4 de oro y destierra un Aliado en juego.",
  flavorText:
    "Un lugar siniestro donde cada uno pagará sus culpas, la canción de los muertos será alguna vez tu canción.",
  rules: { auras: [{ side: "own", cardNameKey: "tartaro", uniqueInPlay: 1 }] },
  behavior: [
    {
      trigger: "activate",
      goldCost: 3,
      usesPerTurn: 1,
      operations: [
        {
          kind: "banish",
          amount: 1,
          target: {
            side: "any",
            area: "single",
            lineage: "none",
            flags: ["AnyNonGold"],
            kindFlags: ["AnyNonGold"],
            zones: ["InPlay"],
          },
        },
      ],
    },
  ],
  source: {
    recordId: 1580,
    torSlug: "tartaro",
    catalogueName: "tartaro",
  },
} satisfies IMyloCardEntry;
