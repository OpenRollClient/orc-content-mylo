import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "091",
  name: {
    en: "Sisifo el Hechicero",
    es: "Sisifo el Hechicero",
  },
  kind: "ally",
  lineage: "hero",
  rarity: "courtier",
  cost: 2,
  force: 2,
  printedKeywords: ["Unblockable"],
  abilityFamilies: ["attack-or-block", "move-or-reorder"],
  abilityNotes: [
    "Hellenic anniversary #171. Unblockable. Shuffle into its Castle when destroyed or banished.",
  ],
  abilityTextEs:
    "Sisifo el Hechicero es imbloqueable. En respuesta a que sea destruido, puedes barajarlo en tu Mazo Castillo.",
  flavorText: "El astuto pillo, llegó a engañar a la misma muerte.",
  rules: { flags: ["Unblockable"] },
  behavior: [
    {
      trigger: "destroyed",
      goldCost: 0,
      operations: [
        {
          kind: "move-card",
          amount: 1,
          fromZones: ["Graveyard"],
          toZone: "castle",
          placement: "castle-shuffle",
          target: { side: "own", area: "single", lineage: "none", flags: ["SelfOnly"] },
        },
      ],
    },
    {
      trigger: "banish",
      goldCost: 0,
      operations: [
        {
          kind: "move-card",
          amount: 1,
          fromZones: ["Banished"],
          toZone: "castle",
          placement: "castle-shuffle",
          target: { side: "own", area: "single", lineage: "none", flags: ["SelfOnly"] },
        },
      ],
    },
  ],
  source: {
    recordId: 1603,
    torSlug: "sisifo-el-hechicero",
    catalogueName: "sisifo el hechicero",
  },
} satisfies IMyloCardEntry;
