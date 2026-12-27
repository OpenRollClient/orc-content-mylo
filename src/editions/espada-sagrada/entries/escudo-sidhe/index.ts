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
  abilityFamilies: ["weapon-attachment", "protection"],
  abilityNotes: [
    "When the bearer blocks, prevent its destruction through turn end.",
  ],
  abilityTextEs:
    "Cuando el portador de Escudo Sidhe bloquea, no puede ser destruido hasta el final del turno.",
  flavorText:
    "El símbolo de poder de los Elfos, el último de una serie de grandes armas, construidas con magia y artesanía.",
  behavior: [
    {
      trigger: "block",
      goldCost: 0,
      operations: [
        {
          kind: "protect-bearer",
          amount: 0,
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
