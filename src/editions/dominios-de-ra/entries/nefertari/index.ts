import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "088",
  name: {
    en: "Nefertari",
    es: "Nefertari",
  },
  kind: "ally",
  lineage: "pharaoh",
  rarity: "courtier",
  cost: 4,
  force: 1,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Los Aliados bloqueados por Nefertari pierden su Habilidad hasta la Fase Final.",
  flavorText:
    "La amada de Ramsés tiene rostro de estrella y ojos de diamante, aunque ella sabe muy bien que este mundo es duro, necesitará más que belleza para combatir a sus enemigos.",
  behavior: [
    {
      trigger: "block",
      goldCost: 0,
      operations: [
        {
          kind: "suppress-abilities",
          amount: 1,
          binding: "event-card",
          target: {
            side: "opposing",
            area: "single",
            flags: [],
            lineage: "none",
            kindFlags: ["Ally"],
          },
          duration: "turn",
        },
      ],
    },
  ],
  source: {
    recordId: 1836,
    torSlug: "nefertari",
    catalogueName: "nefertari",
  },
} satisfies IMyloCardEntry;
