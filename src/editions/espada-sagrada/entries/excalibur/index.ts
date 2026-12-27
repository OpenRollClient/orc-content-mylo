import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "067",
  name: {
    en: "Excalibur",
    es: "Excalibur",
  },
  kind: "weapon",
  lineage: "none",
  rarity: "royal",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["weapon-attachment", "modify-force", "discard"],
  abilityNotes: [
    "Only Arthur can carry Excalibur.",
    "The bearer gains 3 Force.",
    "In your vigil, once per turn optionally discard 1 card to add that card's Gold cost to the bearer's Force.",
    "The source gives no separate duration for the discard bonus.",
  ],
  abilityTextEs:
    "Sólo puede ser portada por Rey Arturo Pendragón. Gana + 3 a la fuerza. En tu fase de vigilia y una vez por turno, puedes descartar 1 para que gane un bono de fuerza igual al coste en oro de la carta descartada.",
  flavorText:
    "Ella, nacida en Avalon, ella creada para el único rey. Ella…y sólo ella elegirá al rey de Inglaterra.",
  rules: {
    equipGate: {
      lineage: "knight",
    },
    forceModifiers: [
      {
        condition: "bearer",
        amount: 3,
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
          kind: "increase-bearer-force",
          amount: 1,
          duration: "turn",
        },
      ],
      usesPerTurn: 1,
      activationCosts: [
        {
          kind: "discard-hand",
          amount: 1,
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
    recordId: 1343,
    torSlug: "excalibur",
    catalogueName: "excalibur",
    unityArtworkId: 467,
  },
} satisfies IMyloCardEntry;
