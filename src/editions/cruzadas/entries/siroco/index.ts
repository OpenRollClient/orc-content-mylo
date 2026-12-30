import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "010",
  name: {
    en: "Siroco",
    es: "Siroco",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "royal",
  cost: 4,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["search", "play-permission"],
  abilityNotes: ["Play an opposing Graveyard Ally of Force three or less without paying its cost."],
  abilityTextEs:
    "En tu Fase de Vigilia, busca en el Cementerio oponente un aliado de fuerza 3 o menos y pónlo en tu Línea de Defensa (hasta salir del juego se considera bajo tu control).",
  flavorText: "El enemigo más terrible es invisible, no usa armas y monta sobre el viento.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "search-zone",
          amount: 1,
          maxTargetForce: 3,
          target: {
            side: "opposing",
            area: "single",
            lineage: "none",
            flags: [],
            kindFlags: ["Ally"],
          },
          fromZones: ["Graveyard"],
          toZone: "defense",
          placement: "free-play",
        },
      ],
    },
  ],
  source: {
    recordId: 8739,
    torSlug: "siroco",
    catalogueName: "siroco",
  },
} satisfies IMyloCardEntry;
