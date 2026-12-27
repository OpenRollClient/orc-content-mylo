import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "359",
  name: {
    en: "Totem de Dewi",
    es: "Totem de Dewi",
  },
  kind: "totem",
  lineage: "none",
  rarity: "vassal",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Mientras Totem de Dewi este en juego en tu fase de vigilia, solo una vez por turno, puedes nombrar un aliado oponente para que no pueda ser declarado atacante en el proximo turno.",
  flavorText:
    "Un lugar de adoracion para el poderoso se–or de Gales, el campeon de la luz.",
  behavior: [
    {
      trigger: "activate",
      goldCost: 0,
      operations: [
        {
          kind: "grant-flags",
          amount: 0,
          target: {
            side: "opposing",
            area: "single",
            lineage: "none",
            flags: [],
          },
          duration: "until-next-turn",
          protectionFlags: ["CannotAttack"],
        },
      ],
      usesPerTurn: 1,
    },
  ],
  source: {
    recordId: 9216,
    torSlug: "totem_de_dewi",
    catalogueName: "totem de dewi",
  },
} satisfies IMyloCardEntry;
