import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "154",
  name: {
    en: "Gnomo Irlandes",
    es: "Gnomo Irlandes",
  },
  kind: "ally",
  lineage: "challenger",
  rarity: "vassal",
  cost: 3,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Si el turno que Gnomo Irlandés entra en juego, tienes en tu Línea de Defensa a Daana, genera 1 Oro para jugar Aliados de raza Desafiante.",
  flavorText:
    "Construcciones de mundos, arquitectos de sueños, los Gnomos siempre están atentos al llamado de los señores Danaan.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "generate-gold",
          amount: 1,
          goldMode: "virtual-pool",
          restrictedKindFlags: ["Ally"],
          restrictedLineage: "challenger",
          condition: {
            kind: "min-zone-count",
            count: 1,
            kindFlags: ["Ally"],
            zones: ["Defense"],
            side: "own",
            cardNameKey: "daana",
          },
        },
      ],
    },
  ],
  source: {
    recordId: 9011,
    torSlug: "gnomo_irlandes",
    catalogueName: "gnomo irlandes",
  },
} satisfies IMyloCardEntry;
