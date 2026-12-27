import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "204",
  name: {
    en: "Gwyllion",
    es: "Gwyllion",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "vassal",
  cost: 0,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["look-or-reveal"],
  abilityNotes: ["Opponents play with their hands revealed for 2 turns."],
  abilityTextEs: "Por dos turnos, los oponentes juegan mostrando su mano.",
  flavorText:
    "Antepasados de los Elfos, ahora deambulan por la tierra del hombre para ayudar a los artistas y a los creadores,",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "apply-aura",
          amount: 1,
          aura: {
            side: "opposing",
            revealHand: 1,
          },
          duration: "until-next-turn",
        },
      ],
    },
  ],
  source: {
    recordId: 1480,
    torSlug: "gwyllion",
    catalogueName: "gwyllion",
    unityArtworkId: 604,
  },
} satisfies IMyloCardEntry;
