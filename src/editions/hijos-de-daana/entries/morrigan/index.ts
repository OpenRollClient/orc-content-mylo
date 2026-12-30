import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "074",
  name: {
    en: "Morrigan",
    es: "Morrigan",
  },
  kind: "ally",
  lineage: "challenger",
  rarity: "courtier",
  cost: 3,
  force: 2,
  printedKeywords: [],
  abilityFamilies: ["modify-force"],
  abilityNotes: [
    "Daana Anniversary. Permanent bonus on entry only to Allies currently under your control.",
  ],
  abilityTextEs:
    "Cuando Morrigan entra en juego, todos los Aliados en juego ganan 1 a la fuerza permanentemente.",
  flavorText: "La señora de la guerra y el inframundo; una oscura dama de inmenso poder.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "modify-turn-force",
          amount: 1,
          target: {
            side: "own",
            kindFlags: ["Ally"],
            area: "all",
            lineage: "none",
            flags: [],
          },
          duration: "permanent",
        },
      ],
    },
  ],
  source: {
    recordId: 8931,
    torSlug: "morrigan",
    catalogueName: "morrigan",
  },
} satisfies IMyloCardEntry;
