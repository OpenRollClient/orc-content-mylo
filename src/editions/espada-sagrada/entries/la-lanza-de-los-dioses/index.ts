import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "071",
  name: {
    en: "Spear of the Gods",
    es: "La Lanza de los Dioses",
  },
  kind: "weapon",
  lineage: "none",
  rarity: "royal",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: [
    "weapon-attachment",
    "modify-force",
    "move-or-reorder",
    "banish",
  ],
  abilityNotes: [
    "The bearer gains 4 Force.",
    "At your turn end, if the bearer survived the battle, regroup it to defense and banish this Weapon.",
  ],
  abilityTextEs:
    "Su portador gana + 4 a la fuerza. En respuesta a finalizar tu turno y si el portador no fue destruido en batalla mitológica, agrúpalo a línea de defensa y destierra La Lanza de Los Dioses.",
  flavorText:
    "El destino creó esta lanza, con el único propósito de demostrar cuan frágiles son los humanos.",
  original: {
    kind: "totem",
    printedKeywords: [],
  },
  rules: {
    forceModifiers: [
      {
        amount: 4,
        condition: "bearer",
        lineage: "none",
      },
    ],
  },
  behavior: [
    {
      trigger: "end-turn",
      goldCost: 0,
      operations: [
        {
          kind: "regroup-card",
          amount: 1,
          target: {
            side: "own",
            area: "all",
            lineage: "none",
            flags: [],
            bearerOnly: 1,
          },
        },
        {
          kind: "banish",
          amount: 1,
          fromZones: ["Attached"],
          target: {
            side: "own",
            area: "all",
            lineage: "none",
            flags: ["SelfOnly"],
          },
        },
      ],
    },
  ],
  source: {
    recordId: 1347,
    torSlug: "la-lanza-de-los-dioses",
    catalogueName: "la lanza de los dioses",
    unityArtworkId: 471,
  },
} satisfies IMyloCardEntry;
