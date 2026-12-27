import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "162",
  name: {
    en: "Señor Oscuro",
    es: "Señor Oscuro",
  },
  kind: "ally",
  lineage: "shadow",
  rarity: "vassal",
  cost: 5,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En respuesta a que uno de tus Aliados de raza Sombra sea destruido, puedes desterrar a Señor Oscuro para salvarlo.",
  flavorText:
    "Un elfo que ha vendido su alma a los dioses más siniestros. ¿Quién cantará la época en que eras libre y feliz?.",
  behavior: [
    {
      trigger: "response-play",
      goldCost: 0,
      operations: [
        {
          kind: "prevent-effect",
          amount: 0,
          preventKind: "destruction",
        },
      ],
      activationCosts: [
        {
          kind: "banish-self",
          amount: 1,
        },
      ],
      triggerFilter: {
        side: "own",
        kindFlags: ["Ally"],
        lineage: "shadow",
      },
      responseTriggers: ["destruction"],
    },
  ],
  source: {
    recordId: 9019,
    torSlug: "senor_oscuro",
    catalogueName: "seor oscuro",
  },
} satisfies IMyloCardEntry;
