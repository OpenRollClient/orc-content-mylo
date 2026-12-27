import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "120",
  name: {
    en: "Caliope",
    es: "Caliope",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "courtier",
  cost: 1,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Si juegas Calíope en tu primer turno, tu oponente no podrá jugar habilidades que afecten a tus oros por el resto del juego.",
  flavorText: "Amor de mi alma, tus canciones guían mi fría vida.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "apply-aura",
          amount: 1,
          aura: {
            side: "own",
            protectGold: 1,
          },
          duration: "permanent",
          condition: {
            kind: "turn-number-min",
            count: 3,
            negated: 1,
          },
        },
      ],
    },
  ],
  source: {
    recordId: 1632,
    torSlug: "caliope",
    catalogueName: "caliope",
  },
} satisfies IMyloCardEntry;
