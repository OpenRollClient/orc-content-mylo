import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "188",
  name: {
    en: "El Perdon de Ra",
    es: "El Perdon de Ra",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "vassal",
  cost: 2,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["protection", "draw", "mill"],
  abilityNotes: [
    "Ra #322. Shield one friendly Ally until the next turn. With Ra, also draw and mill one opposing card.",
  ],
  abilityTextEs:
    "En tu Fase de Vigilia, juega El Perdón de Ra para que Ra no pueda ser afectado por Habilidades de cartas oponentes hasta tu próxima Fase de Vigilia.",
  flavorText:
    "¡Ponte de pie, oh Seth, bienamado de Ra! ¡Permanece en tu lugar en la nave de Ra! El ha recibido su corazón como justificación. Tú derrotas a los enemigos de Ra todos los días.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "grant-flags",
          amount: 0,
          target: { side: "own", area: "single", lineage: "none", flags: [], kindFlags: ["Ally"] },
          duration: "until-next-turn",
          protectionFlags: ["ImmuneOpposingEffects"],
        },
        {
          kind: "draw",
          amount: 1,
          fromZones: ["Castle"],
          condition: {
            kind: "controls-named-card",
            side: "own",
            cardNameKey: "ra",
            kindFlags: ["Ally"],
          },
        },
        {
          kind: "mill-opponent",
          amount: 1,
          condition: {
            kind: "controls-named-card",
            side: "own",
            cardNameKey: "ra",
            kindFlags: ["Ally"],
          },
        },
      ],
    },
  ],
  source: {
    recordId: 1936,
    torSlug: "el-perdon-de-ra",
    catalogueName: "el perdon de ra",
  },
} satisfies IMyloCardEntry;
