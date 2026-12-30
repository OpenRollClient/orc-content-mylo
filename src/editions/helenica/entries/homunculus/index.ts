import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "190",
  name: {
    en: "Homunculus",
    es: "Homunculus",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "vassal",
  cost: 1,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["banish", "move-or-reorder", "resource-cost"],
  abilityNotes: [
    "Hellenic anniversary #281. Banish two opposing Graveyard cards. From the Graveyard banish another friendly card there to recycle this spell.",
  ],
  abilityTextEs: "Busca en el Cementerio oponente 2 cartas y luego destiérralas.",
  flavorText: "Creación de sacerdotes y hechiceros, resulta muy práctico como espía y mensajero.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "banish",
          amount: 2,
          select: 1,
          exactCount: 1,
          target: {
            side: "opposing",
            area: "single",
            lineage: "none",
            flags: ["IncludeGold"],
            zones: ["Graveyard"],
            kindFlags: ["Any"],
          },
          fromZones: ["Graveyard"],
          minCount: 2,
          maxCount: 2,
        },
      ],
    },
    {
      trigger: "while-in-graveyard",
      goldCost: 0,
      operations: [
        {
          kind: "banish",
          amount: 1,
          select: 1,
          asCost: 1,
          fromZones: ["Graveyard"],
          target: {
            side: "own",
            area: "single",
            lineage: "none",
            flags: ["IncludeGold", "ExcludeSelf"],
            zones: ["Graveyard"],
            kindFlags: ["Any"],
          },
        },
        {
          kind: "move-card",
          amount: 1,
          fromZones: ["Graveyard"],
          target: { side: "own", area: "single", lineage: "none", flags: ["SelfOnly"] },
          toZone: "castle",
          placement: "castle-shuffle",
        },
      ],
      unlimitedUses: 1,
    },
  ],
  source: {
    recordId: 1702,
    torSlug: "homunculus",
    catalogueName: "homunculus",
  },
} satisfies IMyloCardEntry;
