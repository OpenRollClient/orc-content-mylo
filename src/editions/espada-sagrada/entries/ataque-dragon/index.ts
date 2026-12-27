import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "199",
  name: {
    en: "Dragon Attack",
    es: "Ataque Dragón",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "vassal",
  cost: 2,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["modify-force"],
  abilityNotes: ["Give a Dragon 2 Force through turn end."],
  abilityTextEs: "Un Dragón gana + 2 a la fuerza hasta el final turno.",
  flavorText:
    "Esparciendo sus alientos letales, los dragones atormentan a los pueblos del norte, ignorantes de toda vida, ignorantes de toda compasión.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "modify-turn-force",
          amount: 2,
          target: {
            side: "any",
            area: "single",
            lineage: "dragon",
            flags: [],
          },
        },
      ],
    },
  ],
  source: {
    recordId: 1475,
    torSlug: "ataque-dragon",
    catalogueName: "ataque dragon",
    unityArtworkId: 599,
  },
} satisfies IMyloCardEntry;
