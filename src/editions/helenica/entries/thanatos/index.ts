import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "010",
  name: {
    en: "Thanatos",
    es: "Thanatos",
  },
  kind: "ally",
  lineage: "olympian",
  rarity: "royal",
  cost: 5,
  force: 2,
  printedKeywords: ["Unique"],
  abilityFamilies: ["choose-mode-or-name", "destroy"],
  abilityNotes: [
    "Once during Vigil, name an Ally on the battlefield to destroy all Allies with that name.",
  ],
  abilityTextEs:
    "En tu Fase de Vigilia, sólo una vez por turno, puedes nombrar un Aliado en juego. Todos los Aliados con ese nombre deben ser destruidos. Carta única.",
  flavorText:
    "El genio de la muerte ha comenzado su canción, puede que pronuncie tu nombre el dia de hoy.",
  rules: {
    flags: ["Unique"],
  },
  behavior: [
    {
      trigger: "activate",
      goldCost: 0,
      operations: [
        {
          kind: "choose-mode",
          amount: 0,
          chooseKind: "choose-card-name",
          fromZones: ["Defense", "Attack"],
        },
        {
          kind: "destroy",
          amount: 0,
          target: {
            side: "any",
            area: "all",
            lineage: "none",
            flags: ["MatchChosenName"],
          },
        },
      ],
      usesPerTurn: 1,
      condition: {
        kind: "during-vigil",
      },
    },
  ],
  source: {
    recordId: 1522,
    torSlug: "thanatos",
    catalogueName: "thanatos",
  },
} satisfies IMyloCardEntry;
