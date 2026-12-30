import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "104",
  name: {
    en: "Witch Anise",
    es: "Bruja Anís",
  },
  kind: "ally",
  lineage: "faerie",
  rarity: "courtier",
  cost: 2,
  force: 1,
  printedKeywords: [],
  abilityFamilies: ["draw"],
  abilityNotes: [
    "At your turn end, you may draw 1 additional card if all of your Allies are Faeries.",
  ],
  abilityTextEs:
    "En respuesta a finalizar tu turno, y si todos tus aliados son Faeries, roba 1 carta extra.",
  flavorText:
    "Su voz recita hechizos siniestros, esperando la llegada de su señora Morgana. La lúgubre mujer está encerrada entre la maldad y la locura.",
  behavior: [
    {
      trigger: "end-turn",
      goldCost: 0,
      operations: [
        {
          kind: "draw",
          optional: 1,
          amount: 1,
          fromZones: "castle",
        },
      ],
      condition: {
        kind: "all-allies-match",
        side: "own",
        lineage: "faerie",
      },
    },
  ],
  source: {
    recordId: 1380,
    torSlug: "bruja-anis",
    catalogueName: "bruja anis",
    unityArtworkId: 504,
  },
} satisfies IMyloCardEntry;
