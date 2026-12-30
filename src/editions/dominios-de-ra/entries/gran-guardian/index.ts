import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "051",
  name: {
    en: "Gran Guardian",
    es: "Gran Guardian",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "royal",
  cost: 2,
  force: null,
  printedKeywords: ["Unique", "Flash"],
  rules: { flags: ["Unique", "Flash"] },
  abilityFamilies: ["uniqueness", "banish", "cancel-or-suppress", "play-permission"],
  abilityNotes: [],
  abilityTextEs:
    "En respuesta a que tu oponente juegue una carta que haga que uno de tus Aliados salga del juego, juega Gran Guardián para anular esa carta. Busca en el Mazo Castillo oponente todas las copias de esa carta y ponlas en el Cementerio.",
  flavorText:
    "Nadie te tocará Gran Ra, no mientras siga de pie, frente al gran puente. Ni los dioses pueden pasarme por encima.",
  behavior: [
    {
      trigger: "response-play",
      goldCost: 0,
      banishOnPlay: 1,
      responseTriggers: ["card-play"],
      triggerFilter: { side: "opposing", kindFlags: ["AnyNonGold"], maxCost: 3 },
      operations: [
        { kind: "counter-play", amount: 1 },
        {
          kind: "banish",
          amount: 1,
          select: 1,
          optional: 1,
          minCount: 0,
          maxCount: 1,
          target: {
            side: "opposing",
            area: "single",
            lineage: "none",
            flags: [],
            zones: ["Graveyard"],
            equalPendingKind: 1,
          },
        },
      ],
    },
  ],
  source: {
    recordId: 1799,
    torSlug: "gran-guardian",
    catalogueName: "gran guardian",
  },
} satisfies IMyloCardEntry;
