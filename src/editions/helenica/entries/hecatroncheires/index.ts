import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "109",
  name: {
    en: "Hecatroncheires",
    es: "Hecatroncheires",
  },
  kind: "ally",
  lineage: "titan",
  rarity: "courtier",
  cost: 3,
  force: 3,
  printedKeywords: [],
  abilityFamilies: ["destroy"],
  abilityNotes: [
    "Helénica Aniversario #188. On destruction choose an opposing Ally to destroy regardless of lineage.",
  ],
  abilityTextEs:
    "En respuesta a que Hecatroncheires sea destruido, destruye un Aliado de raza Titán oponente.",
  flavorText:
    "Los gigantes que ayudaron a capturar a sus hermanos, los Titanes, cobrándose venganza por sus años de encarcelamiento.",
  behavior: [
    {
      trigger: "destroyed",
      goldCost: 0,
      operations: [
        {
          kind: "destroy",
          select: 1,
          amount: 1,
          target: {
            side: "opposing",
            area: "single",
            lineage: "none",
            kindFlags: ["Ally"],
            flags: [],
          },
        },
      ],
    },
  ],
  source: {
    recordId: 1621,
    torSlug: "hecatroncheires",
    catalogueName: "hecatroncheires",
  },
} satisfies IMyloCardEntry;
