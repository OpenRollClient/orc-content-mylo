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
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["weapon-attachment", "modify-force", "banish", "cancel-or-suppress"],
  abilityNotes: [],
  abilityTextEs:
    "Su portador debe ser un Dragón. Gana + 2 a la fuerza. En tu fase de vigilia, destierra Espada Dragón para anular la habilidad de una carta en juego hasta el final del turno.",
  flavorText:
    "Se dice que un dragón duerme en su interior, esperando ser liberado por la furia de quien la esgrima.",

  rules: {
    forceModifiers: [
      { condition: "bearer", amount: 2, lineage: "none" },
      {
        condition: "bearer-lineage",
        amount: 0,
        lineage: "dragon",
        grantedCardFlags: ["Unblockable"],
      },
    ],
  },
  behavior: [
    {
      trigger: "activate",
      goldCost: 0,
      activationCosts: [{ kind: "banish-self", amount: 1 }],
      operations: [
        {
          kind: "suppress-abilities",
          amount: 1,
          select: 1,
          allCopies: 1,
          target: {
            side: "any",
            area: "single",
            lineage: "none",
            flags: [],
            kindFlags: ["AnyNonGold"],
            zones: ["InPlay"],
          },
          duration: "turn",
        },
      ],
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
