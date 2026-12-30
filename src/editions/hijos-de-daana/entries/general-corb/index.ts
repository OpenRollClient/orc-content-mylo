import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "026",
  name: {
    en: "General Corb",
    es: "General Corb",
  },
  kind: "ally",
  lineage: "shadow",
  rarity: "royal",
  cost: 4,
  force: 4,
  printedKeywords: [],
  abilityFamilies: ["banish", "protection", "mill"],
  abilityNotes: [
    "Daana Anniversary. Optional exile of two opposing Castle cards. Mill two to save another friendly Ally once per turn.",
  ],
  abilityTextEs:
    "En respuesta a que un Aliado de raza Sombra sea destruido, sube a General Corb a tu mano para salvarlo.",
  flavorText: "El lugarteniente de Balor protegerá a su rey de cualquier mal.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      optional: 1,
      operations: [
        {
          kind: "move-card",
          amount: 2,
          topOnly: 1,
          fromZones: ["Castle"],
          toZone: "banished",
          target: {
            side: "opposing",
            area: "all",
            flags: ["IncludeGold"],
            lineage: "none",
            kindFlags: ["Any"],
            zones: ["Castle"],
          },
        },
      ],
    },
    {
      trigger: "response-play",
      goldCost: 0,
      usesPerTurn: 1,
      responseTriggers: ["destruction"],
      triggerFilter: { side: "own", kindFlags: ["Ally"], excludeSelf: 1 },
      activationCosts: [{ kind: "mill-self", amount: 2 }],
      operations: [{ kind: "prevent-effect", amount: 0, preventKind: "destruction" }],
    },
  ],
  source: {
    recordId: 8883,
    torSlug: "general_corb",
    catalogueName: "general corb",
  },
} satisfies IMyloCardEntry;
