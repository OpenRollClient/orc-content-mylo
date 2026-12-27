import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "308",
  name: {
    en: "Limpiar Conjuro",
    es: "Limpiar Conjuro",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "courtier",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Cancela la habilidad de un Tótem o Arma que esté afectando a una de tus cartas en juego, por el resto del juego.",
  flavorText:
    "Fuera maleficios, maldiciones y dolores. Adiós a la enfermedad y la peste ¡Que los demonios vuelen lejos de mí!.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "suppress-abilities",
          amount: 1,
          select: 1,
          target: {
            side: "any",
            area: "single",
            flags: ["AnyNonGold"],
            lineage: "none",
            kindFlags: ["Weapon", "Totem"],
            affectsOwn: 1,
          },
          duration: "permanent",
        },
      ],
    },
  ],
  source: {
    recordId: 9295,
    torSlug: "limpiar_conjuro",
    catalogueName: "limpiar conjuro",
  },
} satisfies IMyloCardEntry;
