import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "058",
  name: {
    en: "Manzanas de la Vida",
    es: "Manzanas de la Vida",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "royal",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En respuesta a la Fase de Asignación de daño, juega Manzanas de la Vida para barahar en tu Mazo Castillo todos los Aliados que hayan sido destruidos en Batalla Mitológica.",
  flavorText:
    "Del oriente del mundo llegan estas doradas frutas que reviven el espíritu de los caídos.",
  behavior: [
    {
      trigger: "response-play",
      goldCost: 0,
      operations: [
        {
          kind: "move-card",
          amount: 1,
          fromZones: "graveyard",
          toZone: "castle",
          target: {
            side: "own",
            area: "all",
            flags: [],
            lineage: "none",
            kindFlags: ["Ally"],
            combatDestroyed: 1,
          },
          placement: "castle-shuffle",
        },
      ],
      responseTriggers: ["damage-dealt"],
      triggerFilter: {
        side: "any",
      },
    },
  ],
  source: {
    recordId: 8915,
    torSlug: "manzanas_de_la_vida",
    catalogueName: "manzanas de la vida",
  },
} satisfies IMyloCardEntry;
