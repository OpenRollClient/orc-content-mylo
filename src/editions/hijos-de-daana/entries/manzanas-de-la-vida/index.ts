import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "058",
  name: {
    en: "Manzanas de la Vida",
    es: "Manzanas de la Vida",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "royal",
  cost: 1,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["move-or-reorder", "draw", "resource-cost"],
  abilityNotes: [
    "Daana Anniversary. Recycle a non-Talisman and optionally draw. Mill one to recycle this spell from the Graveyard.",
  ],
  abilityTextEs:
    "En respuesta a la Fase de Asignación de daño, juega Manzanas de la Vida para barahar en tu Mazo Castillo todos los Aliados que hayan sido destruidos en Batalla Mitológica.",
  flavorText:
    "Del oriente del mundo llegan estas doradas frutas que reviven el espíritu de los caídos.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "search-zone",
          amount: 1,
          minCount: 1,
          maxCount: 1,
          fromZones: ["Graveyard"],
          toZone: "castle",
          placement: "castle-shuffle",
          target: {
            side: "own",
            area: "single",
            flags: ["IncludeGold"],
            lineage: "none",
            kindFlags: ["Ally", "Weapon", "Totem", "Gold"],
            zones: ["Graveyard"],
          },
        },
        {
          kind: "choose-mode",
          amount: 1,
          modes: [
            { label: "skip-draw", operations: [] },
            { label: "draw-1", operations: [{ kind: "draw", amount: 1, fromZones: ["Castle"] }] },
          ],
        },
      ],
    },
    {
      trigger: "while-in-graveyard",
      goldCost: 0,
      alsoDuringCombat: 1,
      activationCosts: [{ kind: "mill-self", amount: 1 }],
      operations: [
        {
          kind: "move-card",
          amount: 1,
          target: { side: "own", area: "single", lineage: "none", flags: ["SelfOnly"] },
          fromZones: ["Graveyard"],
          toZone: "castle",
          placement: "castle-shuffle",
        },
      ],
    },
  ],
  source: {
    recordId: 8915,
    torSlug: "manzanas_de_la_vida",
    catalogueName: "manzanas de la vida",
  },
} satisfies IMyloCardEntry;
