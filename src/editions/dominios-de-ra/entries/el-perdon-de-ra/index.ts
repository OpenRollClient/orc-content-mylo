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
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En tu Fase de Vigilia, juega El Perdón de Ra para que Ra no pueda ser afectado por Habilidades de cartas oponentes hasta tu próxima Fase de Vigilia.",
  flavorText:
    "¡Ponte de pie, oh Seth, bienamado de Ra! ¡Permanece en tu lugar en la nave de Ra! El ha recibido su corazón como justificación. Tú derrotas a los enemigos de Ra todos los días.",
  rules: {
    flags: ["VigilOnly"],
  },
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "grant-flags",
          amount: 0,
          target: {
            side: "any",
            area: "single",
            lineage: "none",
            flags: [],
            cardNameKey: "ra",
          },
          duration: "until-next-turn",
          protectionFlags: ["ImmuneOpposingEffects"],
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
