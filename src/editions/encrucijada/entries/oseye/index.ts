import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "245",
  name: {
    en: "Oseye",
    es: "Oseye",
  },
  kind: "ally",
  lineage: "priest",
  rarity: "royal",
  cost: 2,
  force: 3,
  printedKeywords: ["Fury"],
  abilityFamilies: ["attack-or-block", "resource-cost", "move-or-reorder"],
  abilityNotes: [
    "When threatened with destruction or exile, pay two Gold to save this Ally and return it to hand.",
  ],
  abilityTextEs:
    "Oseye no puede ser anulado. Puede atacar el turno que entra en juego. Puedes pagar el coste de Oseye para prevenir que sea destruido o desterrado y subirlo a tu Mano.",
  flavorText:
    "La felicidad de mi pueblo, depende de mí, nadie más sabe donde y como los secretos de Amón y los antepasados de Egipto.",
  rules: {
    protectionFlags: ["CannotBeCountered"],
    flags: ["AttackOnEntry"],
  },
  behavior: [
    {
      trigger: "response-play",
      goldCost: 2,
      operations: [
        {
          kind: "prevent-effect",
          amount: 1,
          duration: "immediate",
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
          fromZones: ["InPlay"],
          toZone: "hand",
        },
      ],
      responseSelfOnly: 1,
      responseTriggers: ["destruction"],
    },
    {
      trigger: "response-play",
      goldCost: 2,
      operations: [
        {
          kind: "prevent-effect",
          amount: 1,
          duration: "immediate",
          preventKind: "banish",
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
          fromZones: ["InPlay"],
          toZone: "hand",
        },
      ],
      responseSelfOnly: 1,
      responseTriggers: ["banish"],
    },
  ],
  source: {
    recordId: 9232,
    torSlug: "oseye",
    catalogueName: "oseye",
  },
} satisfies IMyloCardEntry;
