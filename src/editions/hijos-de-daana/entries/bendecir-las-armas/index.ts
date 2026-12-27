import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "130",
  name: {
    en: "Bendecir las Armas",
    es: "Bendecir las Armas",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "courtier",
  cost: 1,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs: "Anula o destruye cualquier carta que afecte Armas en juego.",
  flavorText:
    "Mi poder hará que tus armas siempre den en el blanco; pero si equivocas tu camino y escoges las sombras, no estaré ahí para ti.",
  behavior: [
    {
      trigger: "response-play",
      goldCost: 0,
      operations: [
        {
          kind: "counter-play",
          amount: 1,
        },
      ],
      responseTriggers: ["card-play"],
      triggerFilter: {
        side: "opposing",
      },
      responseTarget: {
        side: "any",
        kindFlags: ["Weapon"],
        zones: ["AllPlay"],
      },
    },
    {
      trigger: "response-play",
      goldCost: 0,
      operations: [
        {
          kind: "cancel-ability-or-attack",
          amount: 1,
        },
        {
          kind: "destroy",
          amount: 1,
          binding: "pending-card",
          target: {
            side: "opposing",
            area: "single",
            flags: ["IncludeGold"],
            lineage: "none",
            zones: ["AllPlay"],
            kindFlags: ["Any"],
          },
        },
      ],
      responseTriggers: ["ability-activation"],
      triggerFilter: {
        side: "opposing",
      },
      responseTarget: {
        side: "any",
        kindFlags: ["Weapon"],
        zones: ["AllPlay"],
      },
    },
  ],
  source: {
    recordId: 8987,
    torSlug: "bendecir_las_armas",
    catalogueName: "bendecir las armas",
  },
} satisfies IMyloCardEntry;
