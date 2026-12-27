import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "290",
  name: {
    en: "Absalon",
    es: "Absalon",
  },
  kind: "ally",
  lineage: "priest",
  rarity: "courtier",
  cost: 5,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Mientras Absalon esté en tu Línea de Defensa, en respuesta a que juegues un Talismán que no sea de anulación o en respuesta, barájalo en tu Mazo Castillo.",
  flavorText:
    "El sabio cabalista guarda sus secretos en la gran biblioteca. Sólo sus aprendices saben leer sus misteriosos escritos.",
  behavior: [
    {
      trigger: "own-play",
      goldCost: 0,
      operations: [
        {
          kind: "move-card",
          amount: 1,
          target: {
            side: "own",
            area: "single",
            lineage: "none",
            flags: [],
            zones: ["Graveyard"],
            kindFlags: ["Talisman"],
          },
          fromZones: ["Graveyard"],
          toZone: "castle",
          placement: "castle-shuffle",
        },
      ],
      triggerFilter: {
        kindFlags: ["Talisman"],
      },
      condition: {
        kind: "source-in-defense",
      },
    },
  ],
  source: {
    recordId: 9277,
    torSlug: "absalon",
    catalogueName: "absalon",
  },
} satisfies IMyloCardEntry;
