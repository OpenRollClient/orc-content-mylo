import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "126",
  name: {
    en: "Templo de Medusa",
    es: "Templo de Medusa",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "courtier",
  cost: 4,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En respuesta a que tu oponente destierre uno de tus Aliados, destruye todos los Aliados oponentes en juego.",
  flavorText: "Mi castigo será tu muerte humano, mi dolor, tu perdición.",
  rules: {
    flags: ["Flash"],
  },
  behavior: [
    {
      trigger: "response-play",
      goldCost: 0,
      operations: [
        {
          kind: "destroy",
          amount: 0,
          target: {
            side: "opposing",
            area: "all",
            lineage: "none",
            flags: [],
          },
        },
      ],
      triggerFilter: {
        side: "own",
        kindFlags: ["Ally"],
      },
      responseTriggers: ["banish"],
    },
  ],
  source: {
    recordId: 1638,
    torSlug: "templo-de-medusa",
    catalogueName: "templo de medusa",
  },
} satisfies IMyloCardEntry;
