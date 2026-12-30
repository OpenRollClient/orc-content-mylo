import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "020",
  name: {
    en: "Seti",
    es: "Seti",
  },
  kind: "ally",
  lineage: "pharaoh",
  rarity: "royal",
  cost: 2,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Mientras Seti esté en juego, en tu Fase de Vigilia, puedes pagar 1 Oro para que tu oponente bote 1 carta de su Mazo Castillo, con un máximo de 4 Oros por turno.",
  flavorText:
    "El campeón arquero, jefe de las castas militar. Fue un Ken poderoso, fiel cultista de Seth y un amo de la guerra.",
  rules: {
    extraDamageWhen: {
      kind: "controls-named-card",
      side: "own",
      kindFlags: ["Ally"],
      nameWord: "guerrero",
    },
  },
  behavior: [
    {
      trigger: "activate",
      goldCost: 1,
      operations: [
        {
          kind: "mill-opponent",
          amount: 1,
        },
      ],
      usesPerTurn: 4,
      alsoDuringCombat: 1,
    },
  ],
  source: {
    recordId: 1768,
    torSlug: "seti",
    catalogueName: "seti",
  },
} satisfies IMyloCardEntry;
