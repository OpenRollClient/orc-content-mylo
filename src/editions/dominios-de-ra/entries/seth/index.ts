import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "006",
  name: {
    en: "Seth",
    es: "Seth",
  },
  kind: "ally",
  lineage: "eternal",
  rarity: "royal",
  cost: 3,
  force: 3,
  printedKeywords: ["Unblockable"],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Seth es Imbloqueable. Si tu oponente juega una Habilidad que afecte a Seth, debe botar 4 cartas de su Mazo Castillo. En respuesta a que tu oponente bote cartas de su Mazo Castillo, puedes destruir uno de tus Aliados para desterrar esas cartas.",
  flavorText:
    "Sí hermano, no he podido seguir tu sendero de rectitud. Una pesadilla me conduce a través de este mundo, me he transformado en el mal más perfecto y pronto vendré por vuestras cabezas.",
  behavior: [
    {
      trigger: "when-targeted",
      goldCost: 0,
      operations: [
        {
          kind: "mill-opponent",
          amount: 4,
        },
      ],
      triggerFilter: {
        side: "opposing",
      },
    },
    {
      trigger: "response-play",
      goldCost: 0,
      operations: [
        {
          kind: "destroy",
          amount: 1,
          asCost: 1,
          target: {
            side: "own",
            area: "single",
            flags: [],
            lineage: "none",
            kindFlags: ["Ally"],
          },
        },
        {
          kind: "banish",
          amount: 1,
          eventBatch: 1,
        },
      ],
      responseTriggers: ["mill"],
      triggerFilter: {
        side: "opposing",
      },
      unlimitedUses: 1,
    },
  ],
  rules: {
    flags: ["Unblockable"],
  },
  source: {
    recordId: 1754,
    torSlug: "seth",
    catalogueName: "seth",
  },
} satisfies IMyloCardEntry;
