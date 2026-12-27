import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "173",
  name: {
    en: "Morfeo",
    es: "Morfeo",
  },
  kind: "ally",
  lineage: "olympian",
  rarity: "vassal",
  cost: 4,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Puedes destruir a Morfeo para que los jugadores muestren su mano hasta el final del turno.",
  flavorText:
    "Infinitos son mis sueños, infinitas mis historias; en tus ojos, puedo verlo todo.",
  behavior: [
    {
      trigger: "activate",
      goldCost: 0,
      operations: [
        {
          kind: "apply-aura",
          amount: 1,
          aura: {
            side: "any",
            revealHand: 1,
          },
          duration: "turn",
        },
      ],
      activationCosts: [
        {
          kind: "destroy-self",
          amount: 1,
        },
      ],
    },
  ],
  source: {
    recordId: 1685,
    torSlug: "morfeo",
    catalogueName: "morfeo",
  },
} satisfies IMyloCardEntry;
