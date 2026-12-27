import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "326",
  name: {
    en: "Pedubaste I",
    es: "Pedubaste I",
  },
  kind: "ally",
  lineage: "pharaoh",
  rarity: "vassal",
  cost: 4,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Cuando entra en juego, tus Aliados ganan 1 a la fuerza hasta la Fase Final. Si es destruido, súbelo a tu Mano.",
  flavorText:
    "Hijo de una sacerdotisa y de un general, era amado por ambos mundos, pero Amón no sonrie todos los días de la misma manera ni siquiera para sus hijos más amados.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "modify-turn-force",
          amount: 1,
          target: {
            side: "own",
            area: "all",
            lineage: "none",
            flags: [],
          },
          duration: "turn",
        },
      ],
    },
    {
      trigger: "destroyed",
      goldCost: 0,
      operations: [
        {
          kind: "move-card",
          amount: 1,
          target: {
            side: "own",
            area: "single",
            lineage: "none",
            flags: ["SelfOnly"],
          },
          fromZones: ["Graveyard"],
          toZone: "hand",
        },
      ],
    },
  ],
  source: {
    recordId: 9313,
    torSlug: "pedubaste_i",
    catalogueName: "pedubaste i",
  },
} satisfies IMyloCardEntry;
