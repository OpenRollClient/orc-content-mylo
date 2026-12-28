import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "133",
  name: {
    en: "Crear Talisman",
    es: "Crear Talisman",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "courtier",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["banish"],
  abilityNotes: [
    "TKPB26 24/32. Declare a Talisman costing up to three Gold in your graveyard before responses. Banish this play even if it is countered.",
    "Resolve the selected effect without its original casting conditions or payment. Response-only effects cannot be chosen.",
  ],
  abilityTextEs:
    "Toma uno de tus Tótem en juego, ponlo en la Línea de Defensa y considéralo un Aliado de fuerza igual a su coste hasta la Fase Final.",
  flavorText:
    "Bajo una luna de plata todos los hechizos son posibles, incluso crear un objeto con vida y poder propios.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      banishOnPlay: 1,
      operations: [
        {
          kind: "invoke-ability",
          amount: 1,
          invokeTrigger: "enter",
          invokeCopy: 1,
          declareEffectCopy: 1,
          select: 1,
          target: {
            side: "own",
            area: "single",
            flags: [],
            lineage: "none",
            kindFlags: ["Talisman"],
            zones: ["Graveyard"],
            maxCost: 3,
          },
        },
      ],
    },
  ],
  source: {
    recordId: 8990,
    torSlug: "crear_talisman",
    catalogueName: "crear talisman",
  },
} satisfies IMyloCardEntry;
