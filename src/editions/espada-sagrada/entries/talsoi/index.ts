import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "181",
  name: {
    en: "Talsoi",
    es: "Talsoi",
  },
  kind: "ally",
  lineage: "faerie",
  rarity: "vassal",
  cost: 2,
  force: 2,
  printedKeywords: [],
  abilityFamilies: ["move-or-reorder", "modify-force", "attack-or-block"],
  abilityNotes: [
    "LPB4-277. Once during your Vigil, shuffle one or two Goblin cards from your Graveyard into your Castle. Talsoi gains 1 Force and becomes unblockable for this turn.",
  ],
  abilityTextEs:
    "Si Talsoi porta un arma, gana + 1 a la fuerza y debe atacar todos tus turnos.",
  flavorText:
    "Estos primos de los Goblin son aún más desorganizados, pero no subestimes el poder de su lanza, hay muchos confiados en el cementerio.",
  behavior: [
    {
      trigger: "activate",
      goldCost: 0,
      usesPerTurn: 1,
      condition: { kind: "during-vigil" },
      operations: [
        {
          kind: "move-card",
          amount: 1,
          select: 1,
          asCost: 1,
          minCount: 1,
          maxCount: 2,
          fromZones: ["Graveyard"],
          toZone: "castle",
          placement: "castle-shuffle",
          target: {
            side: "own",
            area: "single",
            lineage: "none",
            flags: [],
            zones: ["Graveyard"],
            cardNameKey: "goblin",
          },
        },
        {
          kind: "increase-own-force",
          amount: 1,
          duration: "turn",
        },
        {
          kind: "grant-flags",
          amount: 0,
          target: {
            side: "own",
            area: "all",
            lineage: "none",
            flags: ["SelfOnly"],
          },
          cardFlags: ["Unblockable"],
          duration: "turn",
        },
      ],
    },
  ],
  source: {
    recordId: 1457,
    torSlug: "talsoi",
    catalogueName: "talsoi",
    unityArtworkId: 581,
  },
} satisfies IMyloCardEntry;
