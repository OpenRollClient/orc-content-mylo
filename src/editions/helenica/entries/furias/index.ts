import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "114",
  name: {
    en: "Furias",
    es: "Furias",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "courtier",
  cost: 5,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En respuesta a comenzar el turno oponente, juega Las Furias para que tu oponente se salte su Fase de Agrupar.",
  flavorText:
    "Las hijas del frenesí, ayudantes de Dionisio, señoras de sangre y descontrol.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "restrict-action",
          amount: 0,
          target: {
            side: "opposing",
            area: "all",
            lineage: "none",
            flags: [],
          },
          duration: "until-next-turn",
          restrictionFlags: ["NoRegroup"],
        },
      ],
    },
  ],
  source: {
    recordId: 1626,
    torSlug: "furias",
    catalogueName: "furias",
  },
} satisfies IMyloCardEntry;
