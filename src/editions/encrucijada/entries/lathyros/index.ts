import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "327",
  name: {
    en: "Lathyros",
    es: "Lathyros",
  },
  kind: "ally",
  lineage: "pharaoh",
  rarity: "vassal",
  cost: 3,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Si Lathyros sale del juego puedes elegir un Aliado para que pierda su habilidad hasta la Fase Final.",
  flavorText:
    "Gracias a los Ptolomeos se recuerdan cosas de siglos cubiertos por la niebla, pero controlar el imperio que alguna vez tuvo Alejandro, resultaba imposible. Los brazos de un rey no pueden abarcar al mundo entero.",
  behavior: [
    {
      trigger: "leave",
      goldCost: 0,
      operations: [
        {
          kind: "suppress-abilities",
          amount: 0,
          target: {
            side: "any",
            area: "single",
            lineage: "none",
            flags: [],
          },
          duration: "turn",
        },
      ],
      optional: 1,
    },
  ],
  source: {
    recordId: 9314,
    torSlug: "lathyros",
    catalogueName: "lathyros",
  },
} satisfies IMyloCardEntry;
