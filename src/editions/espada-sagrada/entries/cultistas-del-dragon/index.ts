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
      operations: [
        {
          kind: "reveal-cards",
          amount: 50,
          target: {
            side: "opposing",
            area: "all",
            lineage: "none",
            flags: [],
            zones: ["Hand"],
            kindFlags: ["Any"],
          },
          fromZones: ["Hand"],
        },
        {
          kind: "move-card",
          amount: 1,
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
          minCount: 1,
          maxCount: 1,
        },
      ],
      activationCosts: [
        {
          kind: "sacrifice-self",
          amount: 1,
        },
      ],
      optional: 1,
    },
  ],
  source: {
    recordId: 1446,
    torSlug: "cultistas-del-dragon",
    catalogueName: "cultistas del dragon",
    unityArtworkId: 570,
  },
} satisfies IMyloCardEntry;
