import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "053",
  name: {
    en: "Surprise Attack",
    es: "Ataque Sorpresa",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "royal",
  cost: 2,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["damage-or-reflection"],
  abilityNotes: [
    "Respond to damage resolution by dealing the opponent damage equal to the damage one of their Allies dealt to your Castle.",
  ],
  abilityTextEs:
    "En respuesta a resolver el daño, juega Ataque Sorpresa para que tu oponente reciba el mismo daño hecho a tu mazo castillo por uno de sus Aliados.",
  flavorText:
    "El que ataca primero, pega dos veces, y el que pega dos veces, gana.",
  behavior: [
    {
      trigger: "response-play",
      goldCost: 0,
      operations: [
        {
          kind: "mill-opponent",
          amount: 1,
          dynamicAmount: "castle-damage-dealt",
          select: 1,
          target: {
            side: "opposing",
            area: "single",
            flags: ["DamagedCastleThisTurn"],
            lineage: "none",
            kindFlags: ["Ally"],
          },
        },
      ],
      responseTriggers: ["damage-dealt"],
      triggerFilter: {
        side: "opposing",
      },
    },
  ],
  source: {
    recordId: 1329,
    torSlug: "ataque-sorpresa",
    catalogueName: "ataque sorpresa",
    unityArtworkId: 453,
  },
} satisfies IMyloCardEntry;
