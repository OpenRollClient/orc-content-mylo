import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "291",
  name: {
    en: "Chanoch",
    es: "Chanoch",
  },
  kind: "ally",
  lineage: "priest",
  rarity: "courtier",
  cost: 2,
  force: 2,
  printedKeywords: [],
  abilityFamilies: ["destroy"],
  abilityNotes: [
    "Ra #233. On entry destroy one Weapon or Totem in play, even a friendly one if necessary.",
  ],
  abilityTextEs: "Cuando Chanoch entra en juego, destruye un Arma oponente.",
  flavorText:
    "Muchos fuimos los traductores, ahora el conocimiento del mundo conocido está en un solo lugar. Esta es la obra de dios, no de un hombre.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "destroy",
          amount: 1,
          target: {
            side: "any",
            area: "single",
            lineage: "none",
            flags: [],
            zones: ["Support", "Attached"],
            kindFlags: ["Weapon", "Totem"],
          },
        },
      ],
    },
  ],
  source: {
    recordId: 9278,
    torSlug: "chanoch",
    catalogueName: "chanoch",
  },
} satisfies IMyloCardEntry;
