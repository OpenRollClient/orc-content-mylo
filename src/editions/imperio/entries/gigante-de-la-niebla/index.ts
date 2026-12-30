import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "017",
  name: {
    en: "Gigante de la Niebla",
    es: "Gigante de la Niebla",
  },
  kind: "ally",
  lineage: "titan",
  rarity: "courtier",
  cost: 6,
  force: 8,
  printedKeywords: [],
  abilityFamilies: ["choose-mode-or-name", "destroy", "resource-cost"],
  abilityNotes: [],
  abilityTextEs:
    "Gigante de la Niebla no puede ser agrupado. En tu Fase de Agrupación, puedes pagar 4 Oros para agruparlo.",
  flavorText: "Viven en el lejano norte, con sus hermanos germanos.",
  rules: { flags: ["AttackOnEntry"] },
  behavior: [
    {
      trigger: "regroup-cost",
      goldCost: 0,
      operations: [
        {
          kind: "choose-mode",
          amount: 1,
          modes: [
            {
              label: "gold",
              cost: { kind: "gold", amount: 3 },
              operations: [{ kind: "regroup-card", amount: 1 }],
            },
            {
              label: "destroy",
              operations: [
                {
                  kind: "destroy",
                  amount: 1,
                  select: 1,
                  asCost: 1,
                  fromZones: ["InPlay"],
                  target: {
                    side: "own",
                    area: "single",
                    flags: ["ExcludeSelf"],
                    lineage: "none",
                    kindFlags: ["Ally"],
                  },
                },
                { kind: "regroup-card", amount: 1, requireDestroyed: 1 },
              ],
            },
            { label: "decline", operations: [] },
          ],
        },
      ],
    },
  ],
  source: {
    recordId: 8810,
    torSlug: "gigante_de_la_niebla",
    catalogueName: "gigante de la niebla",
  },
} satisfies IMyloCardEntry;
