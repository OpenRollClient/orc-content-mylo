import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "176",
  name: {
    en: "Talos",
    es: "Talos",
  },
  kind: "ally",
  lineage: "titan",
  rarity: "vassal",
  cost: 2,
  force: 3,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Cuando Talos entra en juego, debes desterrar 1 carta de tu mano.",
  flavorText:
    "El poderoso autómata guarda dentro de sí la capacidad de vivir y morir, casi como un humano.",
  rules: {
    auras: [
      {
        side: "own",
        selfOnly: 1,
        cardFlags: ["Unbanishable"],
        condition: {
          kind: "min-own-lineage-in-play",
          lineage: "titan",
          count: 2,
        },
      },
    ],
  },
  behavior: [
    {
      trigger: "response-play",
      goldCost: 0,
      responseTriggers: ["destruction"],
      responseSelfOnly: 1,
      unlimitedUses: 1,
      operations: [
        {
          kind: "banish",
          amount: 1,
          select: 1,
          asCost: 1,
          target: {
            side: "own",
            area: "single",
            lineage: "none",
            flags: [],
            zones: ["Graveyard"],
            kindFlags: ["Ally"],
          },
          fromZones: ["Graveyard"],
        },
        {
          kind: "prevent-effect",
          amount: 0,
          preventKind: "destruction",
        },
        {
          kind: "move-card",
          amount: 1,
          target: {
            side: "own",
            area: "single",
            lineage: "none",
            flags: ["SelfOnly"],
          },
          fromZones: ["Attack", "Defense"],
          toZone: "hand",
        },
      ],
    },
  ],
  source: {
    recordId: 1688,
    torSlug: "talos",
    catalogueName: "talos",
  },
} satisfies IMyloCardEntry;
