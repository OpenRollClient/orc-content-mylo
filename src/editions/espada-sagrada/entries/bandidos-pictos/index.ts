import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "168",
  name: {
    en: "Pictish Bandits",
    es: "Bandidos Pictos",
  },
  kind: "ally",
  lineage: "dragon",
  rarity: "vassal",
  cost: 1,
  force: 1,
  printedKeywords: [],
  abilityFamilies: ["destroy", "move-or-reorder"],
  abilityNotes: [
    "Optionally destroy these Bandits to shuffle an opposing Ally of equal Force into its Castle.",
  ],
  abilityTextEs:
    "Puedes destruir Bandidos Pictos, para barajar a un Aliado oponente de igual fuerza en su mazo castillo.",
  flavorText:
    "Al amparo de sus amos, asesinos y ladrones se funden con la noche.",
  behavior: [
    {
      trigger: "activate",
      goldCost: 0,
      operations: [
        {
          kind: "destroy",
          amount: 1,
          target: {
            side: "own",
            area: "all",
            flags: ["SelfOnly"],
            lineage: "none",
          },
          asCost: 1,
        },
        {
          kind: "move-card",
          amount: 1,
          fromZones: ["Defense", "Attack"],
          toZone: "castle",
          placement: "castle-shuffle",
          target: {
            side: "opposing",
            area: "single",
            flags: [],
            lineage: "none",
            kindFlags: ["Ally"],
            equalSourceForce: 1,
          },
          requireDestroyed: 1,
        },
      ],
      condition: {
        kind: "during-vigil",
      },
      usesPerTurn: 1,
    },
  ],
  source: {
    recordId: 1444,
    torSlug: "bandidos-pictos",
    catalogueName: "bandidos pictos",
    unityArtworkId: 568,
  },
} satisfies IMyloCardEntry;
