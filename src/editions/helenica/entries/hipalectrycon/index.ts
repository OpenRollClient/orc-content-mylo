import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "192",
  name: {
    en: "Hipalectrycon",
    es: "Hipalectrycon",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "vassal",
  cost: 4,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Hasta el final del turno, un Aliado de raza Titán no puede ser afectado por Talismánes oponentes.",
  flavorText:
    "Híbrido de Caballo y Gallo, ser magnífico, dame tu poder, yo cuidare bien de ti.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "grant-flags",
          amount: 0,
          target: {
            side: "any",
            area: "single",
            lineage: "titan",
            flags: [],
          },
          duration: "turn",
          protectionFlags: ["ImmuneOpposingTalismans"],
        },
      ],
    },
  ],
  source: {
    recordId: 1704,
    torSlug: "hipalectrycon",
    catalogueName: "hipalectrycon",
  },
} satisfies IMyloCardEntry;
