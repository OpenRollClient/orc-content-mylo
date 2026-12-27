import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "099",
  name: {
    en: "Serpentine",
    es: "Serpentino",
  },
  kind: "ally",
  lineage: "dragon",
  rarity: "courtier",
  cost: 3,
  force: 2,
  printedKeywords: [],
  abilityFamilies: ["resource-cost", "modify-force"],
  abilityNotes: [
    "During the Talisman war, optionally pay 1 Gold to reduce an opposing Ally's Force by 1 through turn end.",
  ],
  abilityTextEs:
    "En guerra de Talismanes, puedes pagar 1 oro para que un Aliado oponente gane - 1 a la fuerza hasta el final del turno.",
  flavorText:
    "Su furia se ha desatado, la guerra a sido declarada, nadie estará a salvo de su aliento asesino.",
  behavior: [
    {
      trigger: "activate",
      goldCost: 1,
      operations: [
        {
          kind: "modify-turn-force",
          amount: -1,
          target: {
            side: "opposing",
            area: "single",
            lineage: "none",
            flags: [],
          },
          duration: "turn",
        },
      ],
      usesPerTurn: 50,
      optional: 1,
      condition: {
        kind: "during-combat",
      },
    },
  ],
  source: {
    recordId: 1375,
    torSlug: "serpentino",
    catalogueName: "serpentino",
    unityArtworkId: 499,
  },
} satisfies IMyloCardEntry;
