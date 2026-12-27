import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "260",
  name: {
    en: "Despertar",
    es: "Despertar",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "royal",
  cost: 4,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Descarta un Talismán para mirar la Mano de tu Oponente y descartarle todos los Talismanes que tenga.",
  flavorText:
    "Los ojos del mal se han abierto, ahora tienen hambre de poder, mañana tendrán hambre de ti.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "reveal-cards",
          amount: 50,
          target: {
            side: "opposing",
            area: "all",
            lineage: "none",
            flags: [],
          },
          fromZones: ["Hand"],
        },
        {
          kind: "discard-cards",
          amount: 50,
          target: {
            side: "opposing",
            area: "all",
            lineage: "none",
            flags: [],
            kindFlags: ["Talisman"],
          },
        },
      ],
      activationCosts: [
        {
          kind: "discard-hand",
          amount: 1,
          kindFlags: ["Talisman"],
        },
      ],
    },
  ],
  source: {
    recordId: 9117,
    torSlug: "despertar",
    catalogueName: "despertar",
  },
} satisfies IMyloCardEntry;
