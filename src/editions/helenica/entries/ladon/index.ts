import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "107",
  name: {
    en: "Ladon",
    es: "Ladon",
  },
  kind: "ally",
  lineage: "titan",
  rarity: "courtier",
  cost: 2,
  force: 3,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Ladon sólo puede bloquear. Si Ladon es destruido, barájalo en tu Mazo Castillo.",
  flavorText: "El dragón que cuidaba el jardín de las Hespérides.",
  rules: {
    flags: ["BlockOnly"],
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
    },
  ],
  source: {
    recordId: 1619,
    torSlug: "ladon",
    catalogueName: "ladon",
  },
} satisfies IMyloCardEntry;
