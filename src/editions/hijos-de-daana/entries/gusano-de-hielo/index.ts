import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "099",
  name: {
    en: "Gusano de Hielo",
    es: "Gusano de Hielo",
  },
  kind: "ally",
  lineage: "shadow",
  rarity: "courtier",
  cost: 3,
  force: 5,
  printedKeywords: [],
  abilityFamilies: ["attack-or-block", "destroy"],
  abilityNotes: [
    "Daana Anniversary. Block only. The opponent chooses one of their Allies to destroy on block.",
  ],
  abilityTextEs:
    "Gusano de Hielo no puede ser declarado atacante. Gusano de Hielo puede bloquear más de un Aliado hasta agotar su fuerza.",
  flavorText:
    "Escondidos en la nieve, estos monstruos se tragarían un soldado con todo y armadura.",
  rules: { flags: ["BlockOnly"] },
  behavior: [
    {
      trigger: "block",
      goldCost: 0,
      operations: [
        {
          kind: "destroy",
          amount: 1,
          opponentChooses: 1,
          minCount: 1,
          maxCount: 1,
          target: {
            side: "opposing",
            area: "single",
            lineage: "none",
            flags: [],
            kindFlags: ["Ally"],
          },
        },
      ],
    },
  ],
  source: {
    recordId: 8956,
    torSlug: "gusano_de_hielo",
    catalogueName: "gusano de hielo",
  },
} satisfies IMyloCardEntry;
