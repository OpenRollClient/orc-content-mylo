import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "165",
  name: {
    en: "Cibeles",
    es: "Cibeles",
  },
  kind: "ally",
  lineage: "olympian",
  rarity: "vassal",
  cost: 3,
  force: 1,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Cuando Cibeles entra en juego, nombra un Aliado oponente. Este Aliado deberá atacar el próximo turno o volver a la mano.",
  flavorText:
    "Casta, pura, la transparente diosa castigará con ira a cualquiera que no siga sus órdenes.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "move-card",
          amount: 1,
          target: {
            side: "opposing",
            area: "single",
            flags: [],
            lineage: "none",
            kindFlags: ["Ally"],
            zones: ["Attack", "Defense"],
          },
          fromZones: ["Defense", "Attack"],
          toZone: "hand",
          timing: "next-turn-end",
          ifNoAttack: 1,
        },
      ],
    },
  ],
  source: {
    recordId: 1677,
    torSlug: "cibeles",
    catalogueName: "cibeles",
  },
} satisfies IMyloCardEntry;
