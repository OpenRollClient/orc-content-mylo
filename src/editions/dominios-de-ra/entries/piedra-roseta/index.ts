import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "236",
  name: {
    en: "Piedra Roseta",
    es: "Piedra Roseta",
  },
  kind: "gold",
  lineage: "none",
  rarity: "gold",
  cost: 0,
  force: null,
  printedKeywords: ["Unique"],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En tu Fase de Vigilia, si tienes dos o más Aliados de raza Sacerdote en juego, puedes barajar una carta de tu Mano para robar una carta, máximo 3 veces por turno. Carta Única.",
  flavorText:
    "La piedra que permitió descifrar los misterios del antiguo Egipto, el griego será la puerta abierta a las nieblas de un pasado glorioso.",
  goldValue: 1,
  rules: {
    flags: ["Unique", "ActiveGold"],
  },
  behavior: [
    {
      trigger: "activate",
      goldCost: 0,
      operations: [
        {
          kind: "move-card",
          amount: 1,
          target: {
            side: "own",
            area: "single",
            lineage: "none",
            flags: ["IncludeGold"],
            zones: ["Hand"],
            kindFlags: ["Any"],
          },
          fromZones: ["Hand"],
          toZone: "castle",
          placement: "castle-shuffle",
          minCount: 1,
          maxCount: 1,
        },
        {
          kind: "draw",
          amount: 1,
          fromZones: "castle",
        },
      ],
      usesPerTurn: 3,
      condition: {
        kind: "min-own-lineage-in-play",
        count: 2,
        lineage: "priest",
      },
    },
  ],
  source: {
    recordId: 1984,
    torSlug: "piedra-roseta",
    catalogueName: "piedra roseta",
  },
} satisfies IMyloCardEntry;
