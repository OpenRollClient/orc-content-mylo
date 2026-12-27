import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "309",
  name: {
    en: "Langostas",
    es: "Langostas",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "courtier",
  cost: 2,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Sólo se puede jugar en la Declaración de Bloqueo. Puedes tomar un Arma en juego y considerarla un Aliado bloqueador de fuerza igual a su coste, es Indestructible y en la Fase Final vuelve a su portador.",
  flavorText:
    "La plaga destroza la esperanza del campesino y arruina la riqueza de los países. El Nilo es testigo de las peores plagas.",
  behavior: [
    {
      trigger: "response-play",
      goldCost: 0,
      operations: [
        {
          kind: "change-kind-or-lineage",
          amount: 1,
          newKind: "ally",
          target: {
            side: "any",
            area: "single",
            flags: [],
            lineage: "none",
            kindFlags: ["Weapon"],
            zones: ["Attached"],
          },
          dynamicAmount: "target-cost",
          duration: "turn",
          restoreZone: 1,
          cardFlags: ["Indestructible", "BlockOnly"],
        },
      ],
      responseTriggers: ["attack-ready"],
      triggerFilter: {},
    },
  ],
  source: {
    recordId: 9296,
    torSlug: "langostas",
    catalogueName: "langostas",
  },
} satisfies IMyloCardEntry;
