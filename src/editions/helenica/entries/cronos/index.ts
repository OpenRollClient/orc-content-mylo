import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "032",
  name: {
    en: "Cronos",
    es: "Cronos",
  },
  kind: "ally",
  lineage: "titan",
  rarity: "royal",
  cost: 5,
  force: 5,
  printedKeywords: ["Unique"],
  abilityFamilies: ["uniqueness", "choose-mode-or-name", "destroy", "resource-cost"],
  abilityNotes: [
    "Hellenic anniversary #035. Once per Vigil, spend three Gold or sacrifice a friendly Titan to destroy a rival Ally. May regroup your cards at turn end.",
  ],
  abilityTextEs:
    "En tu Fase de Vigilia, puedes pagar 4 de oro para destruir un Aliado oponente. En respuesta a finalizar tu turno, puedes agrupar tus cartas. Carta única.",
  flavorText: "El tiempo devora a sus hijos, ni los dioses se salvan de sus fauces.",
  rules: { flags: ["Unique"] },
  behavior: [
    {
      trigger: "activate",
      goldCost: 0,
      operations: [
        {
          kind: "choose-mode",
          amount: 1,
          modes: [
            { label: "gold", cost: { kind: "gold", amount: 3 }, operations: [] },
            {
              label: "destroy",
              operations: [
                {
                  kind: "destroy",
                  amount: 1,
                  select: 1,
                  asCost: 1,
                  target: {
                    side: "own",
                    area: "single",
                    flags: [],
                    lineage: "titan",
                    kindFlags: ["Ally"],
                  },
                },
              ],
            },
          ],
        },
        {
          kind: "destroy",
          amount: 1,
          target: {
            side: "opposing",
            area: "single",
            lineage: "none",
            flags: [],
            kindFlags: ["Ally"],
          },
        },
      ],
      usesPerTurn: 1,
      condition: { kind: "during-vigil" },
    },
    {
      trigger: "end-turn",
      goldCost: 0,
      operations: [
        {
          kind: "regroup-card",
          amount: 0,
          target: {
            side: "own",
            area: "all",
            lineage: "none",
            flags: ["IncludeGold"],
            zones: ["Paid", "Attack"],
            kindFlags: ["Any"],
          },
        },
      ],
      optional: 1,
    },
  ],
  source: {
    recordId: 1544,
    torSlug: "cronos",
    catalogueName: "cronos",
  },
} satisfies IMyloCardEntry;
