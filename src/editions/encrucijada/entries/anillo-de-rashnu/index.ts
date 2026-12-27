import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "302",
  name: {
    en: "Anillo de Rashnu",
    es: "Anillo de Rashnu",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "courtier",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Sólo puedes jugar Anillo de Rashnu en la Fase de Asignación de Daño. Un Aliado en juego no puede ser agrupado por el resto del juego.",
  flavorText:
    "Los Darios portan este anillo, es la única manera de asegurar el control sobre el mundo conocido. Los malditos griegos jamás deben saber su secreto.",
  rules: {
    flags: ["BattleOnly"],
  },
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "grant-flags",
          amount: 0,
          target: {
            side: "any",
            area: "single",
            lineage: "none",
            flags: [],
          },
          duration: "permanent",
          protectionFlags: ["CannotRegroup"],
        },
      ],
    },
  ],
  source: {
    recordId: 9289,
    torSlug: "anillo_de_rashnu",
    catalogueName: "anillo de rashnu",
  },
} satisfies IMyloCardEntry;
