import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "095",
  name: {
    en: "Hector",
    es: "Hector",
  },
  kind: "ally",
  lineage: "hero",
  rarity: "courtier",
  cost: 3,
  force: 0,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Héctor gana 1 a la fuerza por cada Aliado de raza Héroe que tengas en juego. Y si Aquiles está en juego, no puede recibir modificadores de fuerza.",
  flavorText:
    "El héroe troyano tenía el valor de mil hombres, pero esto no sería suficiente para detener al poderoso Aquiles.",
  behavior: [],
  rules: {
    forceModifiers: [
      {
        condition: "self-per-own-ally",
        amount: 1,
        lineage: "hero",
      },
    ],
    auras: [
      {
        side: "own",
        selfOnly: 1,
        ignoreForce: 1,
        condition: {
          kind: "controls-named-card",
          cardNameKey: "aquiles",
          side: "any",
        },
      },
    ],
  },
  source: {
    recordId: 1607,
    torSlug: "hector",
    catalogueName: "hector",
  },
} satisfies IMyloCardEntry;
