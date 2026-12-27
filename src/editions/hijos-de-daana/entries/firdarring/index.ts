import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "149",
  name: {
    en: "Firdarring",
    es: "Firdarring",
  },
  kind: "ally",
  lineage: "challenger",
  rarity: "vassal",
  cost: 4,
  force: 3,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Cuando Firdarring entre en juego, no se podrán jugar Talismanes hasta la Fase Final.",
  flavorText:
    "¿Quieres vivir una vida gris donde la magia no existe?. Bueno, pero no cuenten conmigo.",
  behavior: [
    {
      trigger: "enter",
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
          duration: "turn",
          restrictionFlags: ["NoTalismans"],
        },
      ],
    },
  ],
  source: {
    recordId: 9006,
    torSlug: "firdarring",
    catalogueName: "firdarring",
  },
} satisfies IMyloCardEntry;
