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
  cost: 3,
  force: 1,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Cuando Druida Oscuro entra en juego, se cancelan todas las habilidades de Tótems oponentes hasta la Fase Final.",
  flavorText:
    "¿Crees que conoces el verdadero poder? Pues aún no has probado los dones de la oscuridad.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "suppress-abilities",
          amount: 0,
          target: {
            side: "opposing",
            area: "all",
            lineage: "none",
            flags: [],
            zones: ["Support"],
            kindFlags: ["Totem"],
          },
          duration: "turn",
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
