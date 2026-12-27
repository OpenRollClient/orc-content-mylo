import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "087",
  name: {
    en: "Mountain Dragon",
    es: "Dragón Montaña",
  },
  kind: "ally",
  lineage: "dragon",
  rarity: "courtier",
  cost: 3,
  force: 5,
  printedKeywords: [],
  abilityFamilies: ["destroy"],
  abilityNotes: ["If this Dragon attacks, destroy it at the end of that turn."],
  abilityTextEs:
    "Si Dragón Montaña ataca, debe ser destruido al final del turno.",
  flavorText:
    "Ante algo tan grande, tan poderoso, estás indefenso; tan sólo eres una hormiga.",
  behavior: [
    {
      trigger: "attack",
      goldCost: 0,
      operations: [
        {
          kind: "schedule-self-destruction",
          amount: 0,
        },
      ],
    },
  ],
  source: {
    recordId: 1363,
    torSlug: "dragon-montaa",
    catalogueName: "dragon montaa",
    unityArtworkId: 487,
  },
} satisfies IMyloCardEntry;
