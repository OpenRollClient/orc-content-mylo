import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "319",
  name: {
    en: "Daga de Bote",
    es: "Daga de Bote",
  },
  kind: "weapon",
  lineage: "none",
  rarity: "courtier",
  cost: 1,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["move-or-reorder", "weapon-attachment"],
  abilityNotes: ["Take this Weapon back to hand to prevent destruction or exile of its bearer."],
  abilityTextEs:
    "Puedes subir Daga de Bote a tu Mano para prevenir que el portador sea destruido o desterrado.",
  flavorText:
    "Solamente aquellos que conocen las enseñanzas de Ra podrán utilizar esta hermosa daga, recuerda que debe ser usada para hacer la voluntad de los dioses y no la tuya.",
  behavior: [
    {
      trigger: "response-play",
      goldCost: 0,
      operations: [
        {
          kind: "prevent-effect",
          amount: 1,
          duration: "immediate",
          preventKind: "destruction",
        },
      ],
      activationCosts: [
        {
          kind: "return-self-to-hand",
          amount: 1,
        },
      ],
      responseAffectsBearer: 1,
      responseTriggers: ["destruction"],
    },
    {
      trigger: "response-play",
      goldCost: 0,
      operations: [
        {
          kind: "prevent-effect",
          amount: 1,
          duration: "immediate",
          preventKind: "banish",
        },
      ],
      activationCosts: [
        {
          kind: "return-self-to-hand",
          amount: 1,
        },
      ],
      responseAffectsBearer: 1,
      responseTriggers: ["banish"],
    },
  ],
  source: {
    recordId: 9306,
    torSlug: "daga_de_bote",
    catalogueName: "daga de bote",
  },
} satisfies IMyloCardEntry;
