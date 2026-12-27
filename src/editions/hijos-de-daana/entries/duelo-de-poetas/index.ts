import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "189",
  name: {
    en: "Duelo de Poetas",
    es: "Duelo de Poetas",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "vassal",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Un Aliado que porte Arma puede ser agrupado en la Fase Final.",
  flavorText:
    "Un error y la vergüenza será tu única compañía: si vences beberás cerveza con los dioses.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "regroup-card",
          amount: 1,
          timing: "turn-end",
          target: {
            side: "any",
            area: "single",
            flags: ["RequiresWeapon"],
            lineage: "none",
            kindFlags: ["Ally"],
          },
        },
      ],
    },
  ],
  source: {
    recordId: 9046,
    torSlug: "duelo_de_poetas",
    catalogueName: "duelo de poetas",
  },
} satisfies IMyloCardEntry;
