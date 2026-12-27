import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "195",
  name: {
    en: "Ira de los Elementos",
    es: "Ira de los Elementos",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "vassal",
  cost: 5,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Juega Ira de los Elementos para que un Arma en juego se considere un Aliado de igual fuerza que su coste hasta la Fase Final, luego destruye el arma.",
  flavorText:
    "¡Que rujan los vientos, que se baje la niebla y caiga el rayo! Los elementos harán lo que yo quiera esta noche.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "change-kind-or-lineage",
          amount: 1,
          target: {
            side: "any",
            area: "single",
            flags: ["AnyNonGold"],
            lineage: "none",
            kindFlags: ["Weapon"],
          },
          newKind: "ally",
          dynamicAmount: "target-cost",
          duration: "turn",
          restoreZone: 1,
        },
        {
          kind: "destroy",
          amount: 1,
          timing: "turn-end",
          target: {
            side: "any",
            area: "single",
            flags: [],
            lineage: "none",
            kindFlags: ["Ally"],
          },
          binding: "event-card",
        },
      ],
    },
  ],
  source: {
    recordId: 9052,
    torSlug: "ira_de_los_elementos",
    catalogueName: "ira de los elementos",
  },
} satisfies IMyloCardEntry;
