import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "201",
  name: {
    en: "Capa de Curacion",
    es: "Capa de Curacion",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "vassal",
  cost: 4,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Puedes buscar un Aliado en tu Cementerio y barajarlo con tu Mazo Castillo.",
  flavorText:
    "Si aún hay aliento en tu cuerpo esta manta curará sus heridas, serás un hombre nuevo.",
  behavior: [
    {
      trigger: "enter",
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
            kindFlags: ["Ally"],
          },
          fromZones: ["Graveyard"],
          toZone: "castle",
          placement: "castle-shuffle",
          optional: 1,
        },
      ],
    },
  ],
  source: {
    recordId: 9058,
    torSlug: "capa_de_curacion",
    catalogueName: "capa de curacion",
  },
} satisfies IMyloCardEntry;
