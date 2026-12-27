import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "063",
  name: {
    en: "Águila Imperial",
    es: "Águila Imperial",
  },
  kind: "gold",
  lineage: "none",
  rarity: "vassal",
  cost: 0,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Mientras Águila Imperial esté en tu Reserva, los Aliados de fuerza 1 pierden su habilidad.",
  flavorText:
    "El Águila Imperial se levanta gloriosa sobre las cabezas de los conquistados.",
  goldValue: 1,
  rules: {
    flags: ["ActiveGold"],
  },
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "suppress-abilities",
          amount: 0,
          maxTargetForce: 1,
          target: {
            side: "any",
            area: "all",
            lineage: "none",
            flags: [],
            minForce: 1,
          },
          duration: "while-source-in-play",
        },
      ],
      condition: {
        kind: "min-zone-count",
        count: 1,
        lineage: "none",
        kindFlags: ["Gold"],
        zones: ["Reserve"],
      },
    },
    {
      trigger: "regroup",
      goldCost: 0,
      operations: [
        {
          kind: "suppress-abilities",
          amount: 0,
          maxTargetForce: 1,
          target: {
            side: "any",
            area: "all",
            lineage: "none",
            flags: [],
            minForce: 1,
          },
          duration: "turn",
        },
      ],
      condition: {
        kind: "min-zone-count",
        count: 1,
        lineage: "none",
        kindFlags: ["Gold"],
        zones: ["Reserve"],
      },
    },
    {
      trigger: "opponent-play",
      goldCost: 0,
      operations: [
        {
          kind: "suppress-abilities",
          amount: 0,
          maxTargetForce: 1,
          target: {
            side: "opposing",
            area: "single",
            lineage: "none",
            flags: [],
            minForce: 1,
          },
          duration: "turn",
        },
      ],
      triggerFilter: {
        side: "opposing",
        kindFlags: ["Ally"],
        minForce: 1,
        maxForce: 1,
      },
      condition: {
        kind: "min-zone-count",
        count: 1,
        lineage: "none",
        kindFlags: ["Gold"],
        zones: ["Reserve"],
      },
    },
  ],
  source: {
    recordId: 8856,
    torSlug: "aguila_imperial",
    catalogueName: "guila imperial",
  },
} satisfies IMyloCardEntry;
