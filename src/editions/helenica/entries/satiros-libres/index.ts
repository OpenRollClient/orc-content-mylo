import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "206",
  name: {
    en: "Satiros Libres",
    es: "Satiros Libres",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "vassal",
  cost: 1,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Juega Sátiros Libres para cancelar la habilidad de un arma en juego, hasta el final del turno.",
  flavorText:
    "Locos señores de las festividades. Desinhibidos, desordenados, libres.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "suppress-abilities",
          amount: 1,
          target: {
            side: "any",
            area: "single",
            lineage: "none",
            flags: [],
            zones: ["Support", "Attached"],
            kindFlags: ["Weapon"],
          },
          duration: "turn",
        },
      ],
    },
  ],
  source: {
    recordId: 1718,
    torSlug: "satiros-libres",
    catalogueName: "satiros libres",
  },
} satisfies IMyloCardEntry;
