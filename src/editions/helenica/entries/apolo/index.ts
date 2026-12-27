import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "008",
  name: {
    en: "Apolo",
    es: "Apolo",
  },
  kind: "ally",
  lineage: "olympian",
  rarity: "royal",
  cost: 4,
  force: 3,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Cuando Apolo entra en juego, se cancelan todos los modificadores a la fuerza. Mientras Apolo esté en juego, no se podrán jugar ni activar modificadores a la fuerza.",
  flavorText: "Tuyos son los dones de la juventud, la canción y la belleza.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "apply-aura",
          amount: 1,
          clearForce: 1,
        },
      ],
    },
  ],
  rules: {
    auras: [
      {
        side: "any",
        ignoreForce: 1,
        preventForceEffects: 1,
      },
    ],
  },
  source: {
    recordId: 1520,
    torSlug: "apolo",
    catalogueName: "apolo",
  },
} satisfies IMyloCardEntry;
