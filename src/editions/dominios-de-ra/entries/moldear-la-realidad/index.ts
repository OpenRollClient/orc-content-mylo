import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "121",
  name: {
    en: "Moldear la Realidad",
    es: "Moldear la Realidad",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "courtier",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Elige uno de tus Aliados y nombra un tipo de carta. Por el resto del juego, ese Aliado se considera de ese tipo.",
  flavorText:
    "Podemos, si queremos, usar nuestro Ka para manejar nuestro mundo. Nada pasa sin él, no es necesario ser un mago para cambiar nuestro mundo.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "choose-mode",
          amount: 0,
          chooseKind: "choose-card-kind",
        },
        {
          kind: "change-kind-or-lineage",
          amount: 0,
          target: {
            side: "own",
            area: "single",
            lineage: "none",
            flags: [],
          },
          duration: "permanent",
        },
      ],
    },
  ],
  source: {
    recordId: 1869,
    torSlug: "moldear-la-realidad",
    catalogueName: "moldear la realidad",
  },
} satisfies IMyloCardEntry;
