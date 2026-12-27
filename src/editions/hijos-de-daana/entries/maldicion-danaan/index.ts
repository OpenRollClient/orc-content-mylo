import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "045",
  name: {
    en: "Maldicion Danaan",
    es: "Maldicion Danaan",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "royal",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Cancela una habilidad activada o disparada de un aliado oponente, tu oponente debe descartar una carta de su mano.",
  flavorText:
    "Quien se oponga a los seres eternos han de conocer el poder del Dagda.",
  behavior: [
    {
      trigger: "response-play",
      goldCost: 0,
      operations: [
        {
          kind: "cancel-ability-or-attack",
          amount: 0,
        },
        {
          kind: "discard-cards",
          amount: 1,
          target: {
            side: "opposing",
            area: "all",
            lineage: "none",
            flags: [],
          },
        },
      ],
      triggerFilter: {
        side: "opposing",
        kindFlags: ["Ally"],
      },
      responseTriggers: ["ability-activation"],
    },
  ],
  source: {
    recordId: 8902,
    torSlug: "maldicion_danaan",
    catalogueName: "maldicion danaan",
  },
} satisfies IMyloCardEntry;
