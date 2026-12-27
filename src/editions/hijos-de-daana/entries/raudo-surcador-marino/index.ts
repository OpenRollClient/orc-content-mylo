import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "044",
  name: {
    en: "Raudo Surcador Marino",
    es: "Raudo Surcador Marino",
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
    "En respuesta a que tu oponente designe un Aliado bloqueador, puedes jugar Raudo Surcador Marino para cambiarlo por otro de sus Aliados.",
  flavorText:
    "La nave podía tomar cualquier forma y llevar a sus pilotos a cualquier parte del mundo.",
  behavior: [
    {
      trigger: "response-play",
      goldCost: 0,
      operations: [
        {
          kind: "force-block",
          amount: 1,
          replaceBlocker: 1,
          target: {
            side: "opposing",
            area: "single",
            flags: [],
            lineage: "none",
            kindFlags: ["Ally"],
            zones: ["Defense"],
          },
        },
      ],
      responseTriggers: ["block-declaration"],
      triggerFilter: {
        side: "opposing",
      },
    },
  ],
  source: {
    recordId: 8901,
    torSlug: "raudo_surcador_marino",
    catalogueName: "raudo surcador marino",
  },
} satisfies IMyloCardEntry;
