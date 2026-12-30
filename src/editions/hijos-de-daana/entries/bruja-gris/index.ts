import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "165",
  name: {
    en: "Bruja Gris",
    es: "Bruja Gris",
  },
  kind: "ally",
  lineage: "shadow",
  rarity: "vassal",
  cost: 3,
  force: 1,
  printedKeywords: [],
  abilityFamilies: ["restrict-actions"],
  abilityNotes: [
    "Choose one opposing attacker on entry. That Ally cannot regroup while this source remains.",
  ],
  abilityTextEs:
    "Mientras Bruja Gris esté en tu Línea de defensa, un Aliado oponente en Línea de Ataque no podrá ser agrupado.",
  flavorText:
    "Una mujer ajusta cuentas con aquellos que la dejaron atrás: los humanos son mal agradecidos y crueles.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "grant-flags",
          amount: 1,
          select: 1,
          target: {
            side: "opposing",
            area: "single",
            flags: [],
            lineage: "none",
            kindFlags: ["Ally"],
            zones: ["Attack"],
          },
          duration: "while-source-in-play",
          protectionFlags: ["CannotRegroup"],
        },
      ],
    },
  ],
  source: {
    recordId: 9022,
    torSlug: "bruja_gris",
    catalogueName: "bruja gris",
  },
} satisfies IMyloCardEntry;
