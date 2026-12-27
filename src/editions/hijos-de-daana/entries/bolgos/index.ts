import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "034",
  name: {
    en: "Bolgos",
    es: "Bolgos",
  },
  kind: "ally",
  lineage: "defender",
  rarity: "royal",
  cost: 3,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En respuesta a que Bolgos sea declarado bloqueador, todos tus demás Aliados de raza Defensor ganan 1 a la fuerza hasta la Fase Final.",
  flavorText:
    "Tu pueblo vencerá a cualquiera que se le oponga: aunque sea Roma, o los Teutones.",
  behavior: [
    {
      trigger: "block",
      goldCost: 0,
      operations: [
        {
          kind: "modify-turn-force",
          amount: 1,
          target: {
            side: "own",
            area: "all",
            lineage: "defender",
            flags: ["ExcludeSelf"],
          },
          duration: "turn",
        },
      ],
    },
  ],
  source: {
    recordId: 8891,
    torSlug: "bolgos",
    catalogueName: "bolgos",
  },
} satisfies IMyloCardEntry;
