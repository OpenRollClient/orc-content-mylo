import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "131",
  name: {
    en: "Anillo de Fe",
    es: "Anillo de Fe",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "courtier",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs: "Un Aliado es Imbloqueable hasta la Fase Final.",
  flavorText:
    "Este anillo te es dado para que hagas justicia y protejas a tu pueblo, nunca traiciones mi confianza pequeño Sidhe.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "grant-flags",
          amount: 0,
          target: {
            side: "any",
            area: "single",
            lineage: "none",
            flags: [],
          },
          duration: "turn",
          cardFlags: ["Unblockable"],
        },
      ],
    },
  ],
  source: {
    recordId: 8988,
    torSlug: "anillo_de_fe",
    catalogueName: "anillo de fe",
  },
} satisfies IMyloCardEntry;
