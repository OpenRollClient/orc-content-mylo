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
  cost: 3,
  force: 2,
  printedKeywords: [],
  abilityFamilies: ["move-or-reorder"],
  abilityNotes: [
    "Daana Relatos. Optional Ally recovery. If it was a Druid, optionally recycle up to two cards.",
  ],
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
          fromZones: ["Graveyard"],
          toZone: "hand",
          minCount: 0,
          maxCount: 1,
          optional: 1,
          target: {
            side: "own",
            area: "single",
            lineage: "none",
            flags: [],
            kindFlags: ["Ally"],
            zones: ["Graveyard"],
          },
        },
        {
          kind: "move-card",
          amount: 2,
          selectedNameWord: "druida",
          fromZones: ["Graveyard"],
          toZone: "castle",
          placement: "castle-shuffle",
          minCount: 0,
          maxCount: 2,
          optional: 1,
          target: {
            side: "own",
            area: "single",
            lineage: "none",
            flags: ["IncludeGold"],
            kindFlags: ["Any"],
            zones: ["Graveyard"],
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
