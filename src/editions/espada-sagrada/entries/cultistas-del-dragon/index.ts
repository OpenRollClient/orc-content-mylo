import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "170",
  name: {
    en: "Dragon Cultists",
    es: "Cultistas del Dragón",
  },
  kind: "ally",
  lineage: "dragon",
  rarity: "vassal",
  cost: 2,
  force: 1,
  printedKeywords: [],
  abilityFamilies: ["destroy", "look-or-reveal", "move-or-reorder"],
  abilityNotes: [
    "Optionally destroy this Cultist to look at the opposing hand and shuffle one Ally from it into the opposing Castle.",
  ],
  abilityTextEs:
    "Puedes destruir a Cultista del Dragón, para ver la mano de tu oponente y barajar en su mazo castillo una carta de Aliado de su mano.",
  flavorText:
    "Los seguidores del Culto del Dragón poseen ciertos conocimientos mágicos, revelados por sus amos, pero secretamente guardan poderosos hechizos fuera del alcance de sus celadores.",
  behavior: [
    {
      trigger: "activate",
      goldCost: 0,
      alsoDuringCombat: 1,
      operations: [
        {
          kind: "destroy",
          amount: 1,
          asCost: 1,
          target: { side: "own", area: "all", flags: ["SelfOnly"], lineage: "none" },
        },
        {
          kind: "look-and-reorder",
          inspectOnly: 1,
          amount: 0,
          dynamicAmount: "opposing-hand-count",
          fromZones: ["Hand"],
          target: { side: "opposing", area: "all", flags: [], lineage: "none" },
        },
        {
          kind: "move-card",
          select: 1,
          amount: 1,
          minCount: 1,
          maxCount: 1,
          target: {
            side: "opposing",
            area: "single",
            lineage: "none",
            flags: [],
            zones: ["Hand"],
            kindFlags: ["Ally"],
          },
          fromZones: ["Hand"],
          toZone: "castle",
          placement: "castle-shuffle",
        },
      ],
    },
  ],
  source: {
    recordId: 1446,
    torSlug: "cultistas-del-dragon",
    catalogueName: "cultistas del dragon",
    unityArtworkId: 570,
  },
} satisfies IMyloCardEntry;
