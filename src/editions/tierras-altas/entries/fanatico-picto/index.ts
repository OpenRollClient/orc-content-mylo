import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "334",
  name: {
    en: "Fanatico Picto",
    es: "Fanatico Picto",
  },
  kind: "ally",
  lineage: "shadow",
  rarity: "vassal",
  cost: 3,
  force: 1,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Cuando Fanático Picto entra en juego, elige un Aliado oponente de Raza Defensor. Este aliado no podrá ser declarado atacante en su próximo turno.",
  flavorText:
    "Contra los Celtas, contra los Sajones y Germanos... Contra Roma y su poder. Contra el gran guerrero Vikingo...Soy el viento canibal del norte, jamás seré derrotado.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "grant-flags",
          amount: 0,
          target: {
            side: "opposing",
            area: "single",
            lineage: "defender",
            flags: [],
          },
          duration: "until-next-turn",
          protectionFlags: ["CannotAttack"],
        },
      ],
    },
  ],
  source: {
    recordId: 9191,
    torSlug: "fanatico_picto",
    catalogueName: "fanatico picto",
  },
} satisfies IMyloCardEntry;
