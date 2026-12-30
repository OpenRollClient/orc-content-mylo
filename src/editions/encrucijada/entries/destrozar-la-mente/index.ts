import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "267",
  name: {
    en: "Destrozar la Mente",
    es: "Destrozar la Mente",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "royal",
  cost: 2,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["choose-mode-or-name", "look-or-reveal", "discard"],
  abilityNotes: [],
  abilityTextEs:
    "Mira la mano de tu oponente para elegir una carta que no sea Oro, ésta y todas sus copias no pueden ser jugadas en el próximo turno.",
  flavorText:
    "El monje Ishatita abrió el cofre, se le dijo que Bastet no admitía intrusos, pero nadie escucha las viejas historias. Su mente es ahora parte del pantano más oscuro.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        { kind: "choose-mode", chooseKind: "choose-card-name", amount: 1, publicNamePool: [] },
        {
          kind: "look-and-reorder",
          inspectOnly: 1,
          amount: 0,
          dynamicAmount: "opposing-hand-count",
          fromZones: ["Hand"],
          target: { side: "opposing", area: "all", lineage: "none", flags: [] },
        },
        {
          kind: "discard-cards",
          amount: 0,
          dynamicAmount: "opposing-hand-count",
          ifNamedInHand: 1,
          target: {
            side: "opposing",
            area: "all",
            lineage: "none",
            flags: ["MatchChosenName"],
            kindFlags: ["AnyNonGold"],
          },
        },
      ],
    },
  ],
  source: {
    recordId: 9254,
    torSlug: "destrozar_la_mente",
    catalogueName: "destrozar la mente",
  },
} satisfies IMyloCardEntry;
