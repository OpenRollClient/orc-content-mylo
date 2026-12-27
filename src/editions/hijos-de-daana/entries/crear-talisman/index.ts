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
  cost: 4,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Toma uno de tus Tótem en juego, ponlo en la Línea de Defensa y considéralo un Aliado de fuerza igual a su coste hasta la Fase Final.",
  flavorText:
    "Bajo una luna de plata todos los hechizos son posibles, incluso crear un objeto con vida y poder propios.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "change-kind-or-lineage",
          amount: 1,
          newKind: "ally",
          target: {
            side: "own",
            area: "single",
            flags: [],
            lineage: "none",
            kindFlags: ["Totem"],
            zones: ["Support"],
          },
          dynamicAmount: "target-cost",
          duration: "turn",
          restoreZone: 1,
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
