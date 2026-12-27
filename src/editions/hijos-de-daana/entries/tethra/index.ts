import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "025",
  name: {
    en: "Tethra",
    es: "Tethra",
  },
  kind: "ally",
  lineage: "shadow",
  rarity: "royal",
  cost: 4,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En respuesta a que Tethra sea destruido, no se podrán jugar Armas ni Tótems por el resto del juego.",
  flavorText:
    "El terrible señor de los fomorianos dejará un legado de tristeza y destrucción.",
  behavior: [
    {
      trigger: "destroyed",
      goldCost: 0,
      operations: [
        {
          kind: "restrict-action",
          amount: 0,
          target: {
            side: "any",
            area: "all",
            lineage: "none",
            flags: [],
          },
          duration: "permanent",
          restrictionFlags: ["NoWeapons", "NoTotems"],
        },
      ],
    },
  ],
  source: {
    recordId: 8882,
    torSlug: "tethra",
    catalogueName: "tethra",
  },
} satisfies IMyloCardEntry;
