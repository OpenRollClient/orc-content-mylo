import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "191",
  name: {
    en: "Raza Oculta",
    es: "Raza Oculta",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "vassal",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs: "Un Tótem pierde su habilidad hasta la Fase Final.",
  flavorText:
    "¿No crees en la magia? No importa, nosotros sí creemos en ti pequeño hermano.",
  behavior: [
    {
      trigger: "enter",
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
            zones: ["Support"],
            kindFlags: ["Totem"],
          },
          duration: "turn",
        },
      ],
    },
  ],
  source: {
    recordId: 9048,
    torSlug: "raza_oculta",
    catalogueName: "raza oculta",
  },
} satisfies IMyloCardEntry;
