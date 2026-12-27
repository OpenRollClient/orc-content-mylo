import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "303",
  name: {
    en: "Usar el Viento Este",
    es: "Usar el Viento Este",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "courtier",
  cost: 4,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs: "Un Aliado duplica su fuerza hasta la Fase Final.",
  flavorText:
    "¡Shu amo de los vientos! ¡Eolo amo de los vientos! Escuchen mi llamado, soplen a mi favor, eliminen a la escoria que amenaza Egipto.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "modify-turn-force",
          amount: 0,
          target: {
            side: "any",
            area: "single",
            lineage: "none",
            flags: [],
          },
          duration: "turn",
          dynamicAmount: "target-force",
        },
      ],
    },
  ],
  source: {
    recordId: 9290,
    torSlug: "usar_el_viento_este",
    catalogueName: "usar el viento este",
  },
} satisfies IMyloCardEntry;
