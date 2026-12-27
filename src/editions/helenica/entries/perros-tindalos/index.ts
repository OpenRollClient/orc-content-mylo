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
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Si en juego tienes El Oscuro Hades, puedes jugar Perros Tíndalos para que gane 2 a la fuerza y sea imbloqueable hasta el final del turno.",
  flavorText:
    "Los perros del infierno dan caza a quienes se oponen al gran Hades.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "modify-turn-force",
          amount: 2,
          target: {
            side: "own",
            area: "single",
            lineage: "none",
            flags: [],
            cardNameKey: "el-oscuro-hades",
          },
          duration: "turn",
        },
        {
          kind: "grant-flags",
          amount: 0,
          target: {
            side: "own",
            area: "single",
            lineage: "none",
            flags: [],
            cardNameKey: "el-oscuro-hades",
          },
          duration: "turn",
          cardFlags: ["Unblockable"],
        },
      ],
      condition: {
        kind: "controls-named-card",
        count: 1,
        side: "own",
        cardNameKey: "el-oscuro-hades",
      },
    },
  ],
  source: {
    recordId: 1707,
    torSlug: "perros-tindalos",
    catalogueName: "perros tindalos",
  },
} satisfies IMyloCardEntry;
