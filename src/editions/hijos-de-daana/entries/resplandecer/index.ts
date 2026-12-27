import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "194",
  name: {
    en: "Resplandecer",
    es: "Resplandecer",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "vassal",
  cost: 6,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Juega Resplandecer para ver dos cartas de la Mano de tu oponente y descartar 1 carta.",
  flavorText:
    "¿Qué es ese fulgor heroico que te rodea? ¿Qué es ese extraño brillo que cubre tus armas? ¿Serás tú quien ponga fin a estos años de oscuridad?.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "reveal-cards",
          amount: 2,
          target: {
            side: "opposing",
            area: "all",
            flags: [],
            lineage: "none",
          },
        },
        {
          kind: "discard-cards",
          amount: 1,
          target: {
            side: "opposing",
            area: "all",
            flags: [],
            lineage: "none",
            revealedOnly: 1,
          },
        },
      ],
    },
  ],
  source: {
    recordId: 9051,
    torSlug: "resplandecer",
    catalogueName: "resplandecer",
  },
} satisfies IMyloCardEntry;
