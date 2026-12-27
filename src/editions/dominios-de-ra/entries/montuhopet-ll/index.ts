import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "161",
  name: {
    en: "Montuhopet Ll",
    es: "Montuhopet Ll",
  },
  kind: "ally",
  lineage: "pharaoh",
  rarity: "vassal",
  cost: 1,
  force: 3,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Para jugar a Montuhopet ll, debes devolver a tu Mano uno de tus Aliados de raza Faraón.",
  flavorText:
    "El poderoso monarca sólo tiene un objetivo: romper con el pasado y crear un futuro para la tierra del Ken. Reventar los cielos con la gloria de su imperio.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "move-card",
          amount: 1,
          target: {
            side: "own",
            area: "single",
            lineage: "pharaoh",
            flags: ["ExcludeSelf"],
          },
          fromZones: ["InPlay"],
          toZone: "hand",
        },
      ],
      condition: {
        kind: "min-own-lineage-in-play",
        count: 1,
        lineage: "pharaoh",
      },
    },
  ],
  source: {
    recordId: 1909,
    torSlug: "montuhopet-ll",
    catalogueName: "montuhopet ll",
  },
} satisfies IMyloCardEntry;
