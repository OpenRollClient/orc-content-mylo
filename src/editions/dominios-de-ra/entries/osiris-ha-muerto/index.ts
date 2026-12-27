import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "047",
  name: {
    en: "Osiris Ha Muerto",
    es: "Osiris Ha Muerto",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "royal",
  cost: 4,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs: "Destierra un Aliado en juego. Roba una carta.",
  flavorText:
    "La traición de Seth ha destruido a su enemigo, el buen dios de la luz, y lo... Ha transformado en el príncipe del más allá.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "banish",
          amount: 1,
          target: {
            side: "any",
            area: "single",
            lineage: "none",
            flags: [],
          },
        },
        {
          kind: "draw",
          amount: 1,
          fromZones: "castle",
        },
      ],
    },
  ],
  source: {
    recordId: 1795,
    torSlug: "osiris-ha-muerto",
    catalogueName: "osiris ha muerto",
  },
} satisfies IMyloCardEntry;
