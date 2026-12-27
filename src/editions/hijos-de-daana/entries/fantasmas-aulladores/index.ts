import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "196",
  name: {
    en: "Fantasmas Aulladores",
    es: "Fantasmas Aulladores",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "vassal",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs: "Un Aliado es Imbloqueable hasta la Fase Final.",
  flavorText:
    "¿Escuchas? Ellos eran como tú, hombres ambiciosos, carentes de fe, ignorantes de las tradiciones, ignorantes de las advertencias.",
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
    recordId: 9053,
    torSlug: "fantasmas_aulladores",
    catalogueName: "fantasmas aulladores",
  },
} satisfies IMyloCardEntry;
