import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "005",
  name: {
    en: "Hera",
    es: "Hera",
  },
  kind: "ally",
  lineage: "olympian",
  rarity: "royal",
  cost: 5,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Si Hera es afectada por una habilidad oponente, puedes redirigir esa habilidad a una carta oponente en juego.",
  flavorText: "Celosa y herida…¿puede haber algo mas peligroso?.",
  behavior: [
    {
      trigger: "response-play",
      goldCost: 0,
      operations: [
        {
          kind: "redirect-ability",
          amount: 1,
          target: {
            side: "opposing",
            area: "single",
            flags: ["IncludeGold"],
            lineage: "none",
          },
        },
      ],
      responseTriggers: ["card-play", "ability-activation"],
      triggerFilter: {
        side: "opposing",
      },
      responseAffectsSelf: 1,
      unlimitedUses: 1,
    },
  ],
  source: {
    recordId: 1517,
    torSlug: "hera",
    catalogueName: "hera",
  },
} satisfies IMyloCardEntry;
