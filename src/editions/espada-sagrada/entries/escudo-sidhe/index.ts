import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "069",
  name: {
    en: "Sidhe Shield",
    es: "Escudo Sidhe",
  },
  kind: "weapon",
  lineage: "none",
  rarity: "royal",
  cost: 2,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["weapon-attachment", "discard", "modify-force"],
  abilityNotes: [],
  abilityTextEs:
    "Cuando el portador de Escudo Sidhe bloquea, no puede ser destruido hasta el final del turno.",
  flavorText:
    "El símbolo de poder de los Elfos, el último de una serie de grandes armas, construidas con magia y artesanía.",
  behavior: [
    {
      trigger: "activate",
      goldCost: 0,
      usesPerTurn: 1,
      operations: [
        {
          kind: "discard-cards",
          amount: 1,
          select: 1,
          asCost: 1,
          fromZones: ["Hand"],
          target: {
            side: "own",
            area: "single",
            lineage: "none",
            flags: ["IncludeGold"],
            zones: ["Hand"],
            kindFlags: ["Any"],
          },
        },
        {
          kind: "modify-turn-force",
          amount: 1,
          dynamicAmount: "selected-cost",
          target: { side: "own", area: "single", lineage: "none", flags: [], kindFlags: ["Ally"] },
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
    recordId: 1345,
    torSlug: "escudo-sidhe",
    catalogueName: "escudo sidhe",
    unityArtworkId: 469,
  },
} satisfies IMyloCardEntry;
