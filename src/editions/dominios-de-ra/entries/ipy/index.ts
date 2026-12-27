import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "177",
  name: {
    en: "Ipy",
    es: "Ipy",
  },
  kind: "ally",
  lineage: "priest",
  rarity: "vassal",
  cost: 2,
  force: 1,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En respuesta a que uno de tus Aliados de raza Eterno o Sacerdote sea destruido o barajado, puedes desterrar a Ipy para prevenirlo.",
  flavorText:
    "Sí, soy pequeño, pero si tu salud se deteriora, ¿a quién llamarías? ¿A un curpulento soldado? ¿O a mí, el pequeño Ipy?.",
  behavior: [
    {
      trigger: "response-play",
      goldCost: 0,
      operations: [
        {
          kind: "prevent-effect",
          amount: 0,
          preventKind: "departure",
        },
      ],
      responseTriggers: ["destruction", "shuffle"],
      triggerFilter: {
        side: "own",
        kindFlags: ["Ally"],
        lineageFlags: ["Eternal", "Priest"],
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
    recordId: 1925,
    torSlug: "ipy",
    catalogueName: "ipy",
  },
} satisfies IMyloCardEntry;
