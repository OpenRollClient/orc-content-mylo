import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "124",
  name: {
    en: "Entrenamiento Espartano",
    es: "Entrenamiento Espartano",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "courtier",
  cost: 2,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En respuesta a declarar tu bloqueo, agrupa un Aliado y puedes declararlo bloqueador.",
  flavorText: "Sólo los mejores serán llamados a defender la ciudad.",
  behavior: [
    {
      trigger: "response-play",
      goldCost: 0,
      operations: [
        {
          kind: "regroup-card",
          amount: 1,
          target: {
            side: "own",
            area: "single",
            flags: [],
            lineage: "none",
            kindFlags: ["Ally"],
            zones: ["Attack"],
          },
        },
      ],
      responseTriggers: ["attack-ready"],
      triggerFilter: {
        side: "own",
      },
    },
  ],
  source: {
    recordId: 1636,
    torSlug: "entrenamiento-espartano",
    catalogueName: "entrenamiento espartano",
  },
} satisfies IMyloCardEntry;
