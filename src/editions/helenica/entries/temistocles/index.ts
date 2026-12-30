import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "087",
  name: {
    en: "Temistocles",
    es: "Temistocles",
  },
  kind: "ally",
  lineage: "hero",
  rarity: "courtier",
  cost: 3,
  force: 1,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Cuando Temístocles entra en juego, nombra una carta para que ella y todas sus copias pierdan su habilidad mientras Temístocles permanezca en juego.",
  flavorText:
    "El guiará a loa atenienses a su victoria, luego sus ojos han de ver el dolor de ser despreciado por ellos a quienes defiendes.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "choose-mode",
          amount: 1,
          chooseKind: "choose-card-name",
          publicNamePool: [],
        },
        {
          kind: "apply-aura",
          amount: 1,
          aura: {
            side: "any",
            suppress: 1,
          },
          duration: "while-source-in-play",
          useName: 1,
        },
      ],
    },
  ],
  source: {
    recordId: 1599,
    torSlug: "temistocles",
    catalogueName: "temistocles",
  },
} satisfies IMyloCardEntry;
