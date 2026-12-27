import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "155",
  name: {
    en: "Maestro de Armas",
    es: "Maestro de Armas",
  },
  kind: "ally",
  lineage: "hero",
  rarity: "vassal",
  cost: 4,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En respuesta a que uno de tus Aliados que porta arma sea destruido, puedes desterrar Maestro de Armas para salvarlo.",
  flavorText:
    "El amo de todas las armas, enseña a sus soldados, pero sólo él protegerá al rey de Esparta cuando venga el enemigo.",
  behavior: [
    {
      trigger: "response-play",
      goldCost: 0,
      operations: [
        {
          kind: "prevent-effect",
          amount: 1,
          preventKind: "destruction",
        },
      ],
      responseTriggers: ["destruction"],
      triggerFilter: {
        side: "own",
        kindFlags: ["Ally"],
        requiresWeapon: 1,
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
    recordId: 1667,
    torSlug: "maestro-de-armas",
    catalogueName: "maestro de armas",
  },
} satisfies IMyloCardEntry;
