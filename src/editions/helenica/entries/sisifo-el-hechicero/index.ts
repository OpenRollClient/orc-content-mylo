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
  force: 1,
  printedKeywords: ["Unblockable"],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Sisifo el Hechicero es imbloqueable. En respuesta a que sea destruido, puedes barajarlo en tu Mazo Castillo.",
  flavorText: "El astuto pillo, llegó a engañar a la misma muerte.",
  rules: {
    flags: ["Unblockable"],
  },
  behavior: [
    {
      trigger: "destroyed",
      goldCost: 0,
      operations: [
        {
          kind: "move-card",
          amount: 1,
          target: {
            side: "own",
            area: "single",
            lineage: "none",
            flags: ["SelfOnly"],
          },
          fromZones: ["Graveyard"],
          toZone: "castle",
          placement: "castle-shuffle",
        },
      ],
      optional: 1,
    },
  ],
  source: {
    recordId: 1603,
    torSlug: "sisifo-el-hechicero",
    catalogueName: "sisifo el hechicero",
  },
} satisfies IMyloCardEntry;
