import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "264",
  name: {
    en: "Cuatro Aceros",
    es: "Cuatro Aceros",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "royal",
  cost: 4,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["destroy", "mill"],
  abilityNotes: [
    "Daana Relatos. Destroy a rival non-Gold. If destroyed at cost four or lower, mill four.",
  ],
  abilityTextEs:
    "En tu Fase de Vigilia, si tienes 4 o más Razas distintas en juego, juega Cuatro Aceros para que tu oponente destruya 4 cartas a su elección.Cuatro Aceros no afecta cartas Oro.",
  flavorText:
    "Gajones, irlandeses, scots y anglos contra un enemigo en común: un tirano en la tierra esmeralda.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "destroy",
          amount: 1,
          target: {
            side: "opposing",
            area: "single",
            lineage: "none",
            flags: ["AnyNonGold"],
            kindFlags: ["AnyNonGold"],
          },
        },
        { kind: "mill-opponent", amount: 4, requireDestroyed: 1, maxDestroyedCost: 4 },
      ],
    },
  ],
  source: {
    recordId: 9121,
    torSlug: "cuatro_aceros",
    catalogueName: "cuatro aceros",
  },
} satisfies IMyloCardEntry;
