import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "197",
  name: {
    en: "Gods in the Shadow",
    es: "Dioses en la Sombra",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "vassal",
  cost: 1,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["modify-force"],
  abilityNotes: ["Reduce an opposing Ally's Force by 2 through turn end."],
  abilityTextEs:
    "Un Aliado oponente gana - 2 a la fuerza hasta el final del turno.",
  flavorText:
    "Extraños dioses hablan con Morgana mientras ella duerme. Son seres incorpóreos hijos de tiempos remotos que reclaman algo del poder que se le ha concedido a la hechicera.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "modify-turn-force",
          amount: -2,
          target: {
            side: "opposing",
            area: "single",
            lineage: "none",
            flags: [],
          },
        },
      ],
    },
  ],
  source: {
    recordId: 1473,
    torSlug: "dioses-en-la-sombra",
    catalogueName: "dioses en la sombra",
    unityArtworkId: 597,
  },
} satisfies IMyloCardEntry;
