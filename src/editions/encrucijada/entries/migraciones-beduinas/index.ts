import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "349",
  name: {
    en: "Migraciones Beduinas",
    es: "Migraciones Beduinas",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "vassal",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Si hay un Tótem en juego tus Aliados ganan 1 a la fuerza hasta la Fase Final.",
  flavorText:
    "Muchos llegaron a Egipto desde la lejana Asia, algunos eran comerciantes, otros sólo refugiados, hijos de las guerras Persas.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "modify-turn-force",
          amount: 1,
          target: {
            side: "own",
            area: "all",
            lineage: "none",
            flags: [],
          },
          duration: "turn",
          condition: {
            kind: "min-zone-count",
            count: 1,
            kindFlags: ["Totem"],
            zones: ["Support"],
            side: "any",
          },
        },
      ],
    },
  ],
  source: {
    recordId: 9336,
    torSlug: "migraciones_beduinas",
    catalogueName: "migraciones beduinas",
  },
} satisfies IMyloCardEntry;
