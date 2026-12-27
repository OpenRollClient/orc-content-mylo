import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "202",
  name: {
    en: "Bestia del Caos",
    es: "Bestia del Caos",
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
    "Hasta el final del turno, un Aliado oponente pierde su habilidad y tiene fuerza 0.",
  flavorText:
    "No sabrás que te ataco, de tu mente quedarán borrados recuerdos y amores, al final sólo quedará un fantasma de quien fuiste.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "suppress-abilities",
          amount: 0,
          target: {
            side: "opposing",
            area: "single",
            lineage: "none",
            flags: [],
          },
          duration: "turn",
        },
        {
          kind: "set-force",
          amount: 0,
          target: {
            side: "opposing",
            area: "single",
            lineage: "none",
            flags: [],
          },
          duration: "turn",
        },
      ],
    },
  ],
  source: {
    recordId: 1714,
    torSlug: "bestia-del-caos",
    catalogueName: "bestia del caos",
  },
} satisfies IMyloCardEntry;
