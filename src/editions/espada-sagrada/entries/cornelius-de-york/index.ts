import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "012",
  name: {
    en: "Cornelius of York",
    es: "Cornelius de York",
  },
  kind: "ally",
  lineage: "knight",
  rarity: "royal",
  cost: 5,
  force: 3,
  printedKeywords: [],
  abilityFamilies: ["banish", "destroy"],
  abilityNotes: [
    "During the Talisman war, optionally banish Cornelius to destroy an opposing Knight whose Force is at most his.",
  ],
  abilityTextEs:
    "En guerra de Talismanes, puedes desterrar a Cornelius de York para destruir un Caballero oponente de igual o menor fuerza.",
  flavorText:
    "El conde de York esconde sus planes detrás de una sonrisa inocente y una apariencia delicada.",
  behavior: [
    {
      trigger: "activate",
      goldCost: 0,
      operations: [
        {
          kind: "destroy",
          amount: 1,
          target: {
            side: "opposing",
            area: "single",
            flags: [],
            lineage: "knight",
            kindFlags: ["Ally"],
            maxSourceForce: 1,
          },
        },
      ],
      condition: {
        kind: "during-combat",
      },
      activationCosts: [
        {
          kind: "banish-self",
          amount: 1,
        },
      ],
    },
  ],
  source: {
    recordId: 1288,
    torSlug: "cornelius-de-york",
    catalogueName: "cornelius de york",
    unityArtworkId: 412,
  },
} satisfies IMyloCardEntry;
