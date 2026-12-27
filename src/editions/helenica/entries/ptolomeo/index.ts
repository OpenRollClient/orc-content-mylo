import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "099",
  name: {
    en: "Ptolomeo",
    es: "Ptolomeo",
  },
  kind: "ally",
  lineage: "hero",
  rarity: "courtier",
  cost: 4,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Durante el turno que Ptolomeo entra en juego, tus Aliados de raza Héroe son imbloqueables.",
  flavorText:
    "Su cata guiaría al mundo antiguo hasta la época de Cleopatra, su última descendiente.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "grant-flags",
          amount: 0,
          target: {
            side: "own",
            area: "all",
            lineage: "hero",
            flags: [],
          },
          duration: "turn",
          cardFlags: ["Unblockable"],
        },
      ],
    },
  ],
  source: {
    recordId: 1611,
    torSlug: "ptolomeo",
    catalogueName: "ptolomeo",
  },
} satisfies IMyloCardEntry;
