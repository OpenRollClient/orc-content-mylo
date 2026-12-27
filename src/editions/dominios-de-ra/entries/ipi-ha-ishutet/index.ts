import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "181",
  name: {
    en: "Ipi-Ha-Ishutet",
    es: "Ipi-Ha-Ishutet",
  },
  kind: "ally",
  lineage: "priest",
  rarity: "vassal",
  cost: 3,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En Batalla Mitológica, puedes desterrar a Ipi-Ha-Ishutet para que tus Aliados declarados bloqueadores ganen 2 a la fuerza hasta la Fase Final.",
  flavorText:
    "Témeme, soy el demonio de las arenas, soy tu hambre. Soy el sacerdote perdido de Apophis, el único adorador de la serpiente de la destrucción.",
  behavior: [
    {
      trigger: "activate",
      goldCost: 0,
      operations: [
        {
          kind: "modify-turn-force",
          amount: 2,
          target: {
            side: "own",
            area: "all",
            flags: ["RequiresBlocking"],
            lineage: "none",
            kindFlags: ["Ally"],
          },
        },
      ],
      activationCosts: [
        {
          kind: "banish-self",
          amount: 1,
        },
      ],
      condition: {
        kind: "during-combat",
      },
    },
  ],
  source: {
    recordId: 1929,
    torSlug: "ipi-ha-ishutet",
    catalogueName: "ipi-ha-ishutet",
  },
} satisfies IMyloCardEntry;
