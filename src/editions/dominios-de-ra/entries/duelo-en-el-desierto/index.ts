import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "193",
  name: {
    en: "Duelo en el Desierto",
    es: "Duelo en el Desierto",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "vassal",
  cost: 2,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En tu Fase de Vigilia, juega Duelo en el Desierto para que todos tus Aliados de raza Faraón sean Imbloqueables hasta la Fase Final.",
  flavorText:
    "Los Medjay eran menos, pero nadie pudo con ellos, ese día hasta Apophis hubiese temblado de miedo.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "move-card",
          amount: 1,
          select: 1,
          controllerChoice: 1,
          target: { side: "own", area: "all", lineage: "none", flags: [], kindFlags: ["Ally"] },
          fromZones: ["InPlay"],
          toZone: "castle",
          placement: "castle-shuffle",
        },
        {
          kind: "move-card",
          amount: 1,
          opponentChooses: 1,
          controllerChoice: 1,
          target: {
            side: "opposing",
            area: "all",
            lineage: "none",
            flags: [],
            kindFlags: ["Ally"],
          },
          fromZones: ["InPlay"],
          toZone: "castle",
          placement: "castle-shuffle",
        },
        {
          kind: "draw",
          amount: 1,
          optional: 1,
          checkAtStart: 1,
          condition: {
            kind: "controls-named-card",
            side: "own",
            kindFlags: ["Ally"],
            nameWord: "guerrero",
          },
        },
      ],
    },
  ],
  source: {
    recordId: 1941,
    torSlug: "duelo-en-el-desierto",
    catalogueName: "duelo en el desierto",
  },
} satisfies IMyloCardEntry;
