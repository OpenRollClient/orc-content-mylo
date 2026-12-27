import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "073",
  name: {
    en: "Dragon Sword",
    es: "Espada Dragón",
  },
  kind: "weapon",
  lineage: "none",
  rarity: "royal",
  cost: 4,
  force: null,
  printedKeywords: [],
  abilityFamilies: [
    "weapon-attachment",
    "modify-force",
    "banish",
    "cancel-or-suppress",
  ],
  abilityNotes: [
    "Only a Dragon can carry this Weapon.",
    "The bearer gains 2 Force.",
    "During your vigil, banish the Weapon to suppress one card's ability through turn end.",
  ],
  abilityTextEs:
    "Su portador debe ser un Dragón. Gana + 2 a la fuerza. En tu fase de vigilia, destierra Espada Dragón para anular la habilidad de una carta en juego hasta el final del turno.",
  flavorText:
    "Se dice que un dragón duerme en su interior, esperando ser liberado por la furia de quien la esgrima.",
  rules: {
    equipGate: {
      lineage: "dragon",
    },
    forceModifiers: [
      {
        condition: "bearer",
        amount: 2,
        lineage: "none",
      },
    ],
  },
  behavior: [
    {
      trigger: "activate",
      goldCost: 0,
      operations: [
        {
          kind: "suppress-abilities",
          amount: 1,
          target: {
            side: "any",
            area: "single",
            lineage: "none",
            flags: ["IncludeGold"],
            zones: ["AllPlay"],
            kindFlags: ["Any"],
          },
          duration: "turn",
        },
      ],
      activationCosts: [
        {
          kind: "banish-from-zone",
          amount: 1,
          zones: ["Attached"],
          kindFlags: ["Weapon"],
        },
      ],
      optional: 1,
      condition: {
        kind: "during-vigil",
      },
    },
  ],
  original: {
    kind: "totem",
    printedKeywords: [],
  },
  source: {
    recordId: 1349,
    torSlug: "espada-dragon",
    catalogueName: "espada dragon",
    unityArtworkId: 473,
  },
} satisfies IMyloCardEntry;
