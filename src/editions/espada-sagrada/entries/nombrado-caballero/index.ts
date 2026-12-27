import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "119",
  name: {
    en: "Named Knight",
    es: "Nombrado Caballero",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "courtier",
  cost: 2,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["change-type-or-race"],
  abilityNotes: ["Your Allies count as Knights through turn end."],
  abilityTextEs: "Tus Aliados son Caballeros hasta el final del turno.",
  flavorText:
    "Eres un guardián de todo aquello que es noble, debes proteger a los débiles, pero sobre todo, debes de velar por tu rey.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "change-kind-or-lineage",
          amount: 0,
          target: {
            side: "own",
            area: "all",
            lineage: "none",
            flags: [],
          },
          duration: "turn",
          newLineage: "knight",
        },
      ],
    },
  ],
  source: {
    recordId: 1395,
    torSlug: "nombrado-caballero",
    catalogueName: "nombrado caballero",
    unityArtworkId: 519,
  },
} satisfies IMyloCardEntry;
