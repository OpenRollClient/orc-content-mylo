import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "091",
  name: {
    en: "Druida Oscuro",
    es: "Druida Oscuro",
  },
  kind: "ally",
  lineage: "shadow",
  rarity: "courtier",
  cost: 2,
  force: 3,
  printedKeywords: [],
  abilityFamilies: ["destroy", "attack-or-block"],
  abilityNotes: [
    "Daana Anniversary. Block only. May destroy one opposing Totem costing three or less.",
  ],
  abilityTextEs:
    "Cuando Druida Oscuro entra en juego, se cancelan todas las habilidades de Tótems oponentes hasta la Fase Final.",
  flavorText:
    "¿Crees que conoces el verdadero poder? Pues aún no has probado los dones de la oscuridad.",
  rules: { flags: ["BlockOnly"] },
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "destroy",
          amount: 1,
          select: 1,
          optional: 1,
          minCount: 0,
          maxCount: 1,
          target: {
            side: "opposing",
            area: "single",
            flags: [],
            lineage: "none",
            kindFlags: ["Totem"],
            zones: ["Support"],
            maxCost: 3,
          },
        },
      ],
    },
  ],
  source: {
    recordId: 8948,
    torSlug: "druida_oscuro",
    catalogueName: "druida oscuro",
  },
} satisfies IMyloCardEntry;
