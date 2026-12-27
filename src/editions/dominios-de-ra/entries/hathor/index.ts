import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "079",
  name: {
    en: "Hathor",
    es: "Hathor",
  },
  kind: "ally",
  lineage: "eternal",
  rarity: "courtier",
  cost: 3,
  force: 1,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Cuando Hathor entra en juego, puedes tomar un Aliado oponente de coste 2 y ponerlo en tu Línea de Defensa. Este Aliado debe ser declarado atacante. Si en la Fase Final no fue destruido, vuelve a la Línea de Ataque oponente.",
  flavorText:
    "Diosa madre, esposa y compañera al mismo tiempo. Diosa de la alegría, las fiestas, la embriaguez, la danza y el amor.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "steal-control",
          amount: 1,
          target: {
            side: "opposing",
            area: "single",
            flags: [],
            lineage: "none",
            kindFlags: ["Ally"],
            minCost: 2,
            maxCost: 2,
          },
          select: 1,
          optional: 1,
          duration: "turn",
          toZone: "defense",
          returnZone: "attack",
          cardFlags: ["AttackOnEntry"],
          combatFlags: ["MustAttack"],
        },
      ],
    },
  ],
  source: {
    recordId: 1827,
    torSlug: "hathor",
    catalogueName: "hathor",
  },
} satisfies IMyloCardEntry;
