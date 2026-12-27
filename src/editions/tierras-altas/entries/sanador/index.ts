import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "340",
  name: {
    en: "Sanador",
    es: "Sanador",
  },
  kind: "ally",
  lineage: "defender",
  rarity: "vassal",
  cost: 4,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Cuando Sanador entra en juego, puedes elegir un Aliado de tu Cementerio de Fuerza 1 y ponerla en tu mano.",
  flavorText:
    "Los secretos druídicos jamás se han perdido hijo mío, sólo hay que saber buscarlos. Recuerda que la tierra nos da la respuesta a cada una de nuestras preguntas.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "move-card",
          amount: 1,
          fromZones: "graveyard",
          toZone: "hand",
          minCount: 0,
          maxCount: 1,
          optional: 1,
          maxTargetForce: 1,
          target: {
            side: "own",
            area: "single",
            lineage: "none",
            flags: [],
            zones: ["Graveyard"],
            kindFlags: ["Ally"],
            minForce: 1,
          },
        },
      ],
    },
  ],
  source: {
    recordId: 9197,
    torSlug: "sanador",
    catalogueName: "sanador",
  },
} satisfies IMyloCardEntry;
