import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "017",
  name: {
    en: "Sir Robin de Lockesley",
    es: "Sir Robin de Lockesley",
  },
  kind: "ally",
  lineage: "knight",
  rarity: "royal",
  cost: 3,
  force: 3,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [
    "Take an Ally from either opposing line into Defense. It returns to its owner's Defense at Final even if Robin leaves play.",
  ],
  abilityTextEs:
    "Cuando Sir Robin De Lockesley entra en juego, un aliado en la Línea de Defensa oponente pasa a tu Línea de defensa hasta el final del turno.",
  flavorText:
    "El joven señor de Sherwood arrriesga su señorío, sólo por lealtad a su rey.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "steal-control",
          amount: 1,
          target: {
            side: "opposing",
            area: "single",
            lineage: "none",
            flags: [],
            zones: ["Attack", "Defense"],
            kindFlags: ["Ally"],
          },
          duration: "turn",
        },
      ],
    },
  ],
  source: {
    recordId: 8746,
    torSlug: "sir_robin_de_lockesley",
    catalogueName: "sir robin de lockesley",
  },
} satisfies IMyloCardEntry;
