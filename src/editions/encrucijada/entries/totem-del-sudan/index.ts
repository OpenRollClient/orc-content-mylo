import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "314",
  name: {
    en: "Totem del Sudan",
    es: "Totem del Sudan",
  },
  kind: "totem",
  lineage: "none",
  rarity: "courtier",
  cost: 4,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En tu Fase Final, si no declaraste ataque, destruye uno de tus Aliados de mayor fuerza. En tu Fase de Vigilia, puedes pagar 2 Oros para que un Aliado oponente deba ser declarado bloqueador este turno.",
  flavorText:
    "Los feroces guerreros queman incienso a su poderoso dios, nadie les asegura un descanso eterno. La virtud de la guerra y la virtud de la paz son la misma, si eres puro de alma conocerás el rostro de Dios.",
  behavior: [
    {
      trigger: "end-turn",
      goldCost: 0,
      operations: [
        {
          kind: "destroy",
          amount: 1,
          target: {
            side: "own",
            area: "single",
            flags: ["HighestForce"],
            lineage: "none",
            kindFlags: ["Ally"],
          },
          select: 1,
        },
      ],
      condition: {
        kind: "declared-attack",
        negated: 1,
      },
    },
    {
      trigger: "activate",
      goldCost: 2,
      operations: [
        {
          kind: "grant-flags",
          amount: 1,
          target: {
            side: "opposing",
            area: "single",
            flags: [],
            lineage: "none",
            kindFlags: ["Ally"],
          },
          combatFlags: ["MustBlock"],
          duration: "turn",
        },
      ],
      condition: {
        kind: "during-vigil",
      },
    },
  ],
  source: {
    recordId: 9301,
    torSlug: "totem_del_sudan",
    catalogueName: "totem del sudan",
  },
} satisfies IMyloCardEntry;
