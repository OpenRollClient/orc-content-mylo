import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "078",
  name: {
    en: "Kepreth",
    es: "Kepreth",
  },
  kind: "ally",
  lineage: "eternal",
  rarity: "courtier",
  cost: 2,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En tu Fase de Vigilia, puedes destruir a Kepreth. En respuesta a que Kepreth sea destruido, puedes nombrar 2 cartas para que tu oponente no pueda jugarlas en el próximo turno. Esta carta no afecta Oros.",
  flavorText:
    "Un dios que renace, y como tal, una deidad presente sobre los muros de las tumbas, en analogía con el renacimiento del difunto en el Más Allá.",
  behavior: [
    {
      trigger: "activate",
      goldCost: 0,
      operations: [],
      condition: {
        kind: "during-vigil",
      },
      activationCosts: [
        {
          kind: "destroy-self",
          amount: 1,
        },
      ],
    },
    {
      trigger: "destroyed",
      goldCost: 0,
      operations: [
        {
          kind: "choose-mode",
          amount: 1,
          chooseKind: "choose-card-name",
        },
        {
          kind: "apply-aura",
          amount: 1,
          aura: {
            side: "opposing",
            denyPlays: 1,
            kindFlags: ["AnyNonGold"],
          },
          duration: "until-next-turn",
          nextTurnOnly: 1,
          useName: 1,
        },
        {
          kind: "choose-mode",
          amount: 1,
          chooseKind: "choose-card-name",
        },
        {
          kind: "apply-aura",
          amount: 1,
          aura: {
            side: "opposing",
            denyPlays: 1,
            kindFlags: ["AnyNonGold"],
          },
          duration: "until-next-turn",
          nextTurnOnly: 1,
          useName: 1,
        },
      ],
      optional: 1,
    },
  ],
  source: {
    recordId: 1826,
    torSlug: "kepreth",
    catalogueName: "kepreth",
  },
} satisfies IMyloCardEntry;
