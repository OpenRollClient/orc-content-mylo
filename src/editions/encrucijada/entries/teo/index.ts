import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "325",
  name: {
    en: "Teo",
    es: "Teo",
  },
  kind: "ally",
  lineage: "pharaoh",
  rarity: "vassal",
  cost: 3,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En tu Fase de Vigilia, sólo una vez por turno, puedes destruir uno de tus Aliados para que uno de tus Aliados sea Imbloqueable hasta la Fase Final.",
  flavorText:
    "Quizás el enemigo más poderoso no sea el que viene del oriente, quizás seamos nosotros nuestras propias Némesis.",
  behavior: [
    {
      trigger: "activate",
      goldCost: 0,
      operations: [
        {
          kind: "destroy",
          amount: 1,
          target: {
            side: "own",
            area: "single",
            flags: [],
            lineage: "none",
            kindFlags: ["Ally"],
          },
          select: 1,
          asCost: 1,
        },
        {
          kind: "grant-flags",
          amount: 1,
          cardFlags: ["Unblockable"],
          duration: "turn",
          select: 1,
          target: {
            side: "own",
            area: "single",
            flags: [],
            lineage: "none",
            kindFlags: ["Ally"],
          },
          requireDestroyed: 1,
        },
      ],
    },
  ],
  source: {
    recordId: 9312,
    torSlug: "teo",
    catalogueName: "teo",
  },
} satisfies IMyloCardEntry;
