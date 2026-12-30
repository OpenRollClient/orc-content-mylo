import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "195",
  name: {
    en: "Perros Tindalos",
    es: "Perros Tindalos",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "vassal",
  cost: 2,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Si en juego tienes El Oscuro Hades, puedes jugar Perros Tíndalos para que gane 2 a la fuerza y sea imbloqueable hasta el final del turno.",
  flavorText: "Los perros del infierno dan caza a quienes se oponen al gran Hades.",

  rules: { flags: ["Exhume"] },
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "modify-turn-force",
          amount: 2,
          duration: "turn",
          select: 1,
          optional: 1,
          minCount: 0,
          maxCount: 1,
          target: { side: "any", area: "single", lineage: "none", flags: [], kindFlags: ["Ally"] },
        },
        {
          kind: "grant-flags",
          amount: 0,
          duration: "turn",
          binding: "selection",
          cardFlags: ["Unblockable"],
          target: { side: "any", area: "single", lineage: "none", flags: [], kindFlags: ["Ally"] },
        },
      ],
    },
  ],
  source: {
    recordId: 1707,
    torSlug: "perros-tindalos",
    catalogueName: "perros tindalos",
  },
} satisfies IMyloCardEntry;
