import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "257",
  name: {
    en: "Kenneth I",
    es: "Kenneth I",
  },
  kind: "ally",
  lineage: "defender",
  rarity: "royal",
  cost: 2,
  force: 1,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Puedes desterrar Kenneth I para anular la habilidad de una carta y todas sus copias, hasta la Fase Final.",
  flavorText:
    "Mac Alpin, ten cuidado con aquellos que dominaron antes que tú, sé más astuto, aprende de sus errores. Esa es la fórmula para mantener el poder",
  behavior: [
    {
      trigger: "activate",
      goldCost: 0,
      operations: [
        {
          kind: "suppress-abilities",
          amount: 1,
          select: 1,
          target: {
            side: "any",
            area: "single",
            flags: ["IncludeGold"],
            lineage: "none",
            kindFlags: ["Any"],
          },
          duration: "turn",
          allCopies: 1,
        },
      ],
      activationCosts: [
        {
          kind: "banish-self",
          amount: 1,
        },
      ],
    },
  ],
  source: {
    recordId: 9114,
    torSlug: "kenneth_i",
    catalogueName: "kenneth i",
  },
} satisfies IMyloCardEntry;
