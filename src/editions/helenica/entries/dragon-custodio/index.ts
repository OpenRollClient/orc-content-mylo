import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "113",
  name: {
    en: "Dragon Custodio",
    es: "Dragon Custodio",
  },
  kind: "ally",
  lineage: "titan",
  rarity: "courtier",
  cost: 4,
  force: 3,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs: "Cuando Dragón Custodio bloquea, duplica su fuerza.",
  flavorText:
    "Suya era la tarea de cuidar el Vellocino, a fuego, garras y sangre defenderá su posición.",
  behavior: [
    {
      trigger: "block",
      goldCost: 0,
      operations: [
        {
          kind: "set-force",
          amount: 0,
          target: {
            side: "own",
            area: "single",
            lineage: "none",
            flags: ["SelfOnly"],
          },
          duration: "until-end-of-combat",
          dynamicAmount: "double-force",
        },
      ],
    },
  ],
  source: {
    recordId: 1625,
    torSlug: "dragon-custodio",
    catalogueName: "dragon custodio",
  },
} satisfies IMyloCardEntry;
