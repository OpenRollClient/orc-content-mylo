import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "274",
  name: {
    en: "Arabar",
    es: "Arabar",
  },
  kind: "weapon",
  lineage: "none",
  rarity: "royal",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Arabar sólo puede ser portada por un Aliado de Raza Defensor. En respuesta a que el portador de Arabar salga del juego, puedes desterrar Arabar para subirlo a tu Mano.",
  flavorText:
    "El león blanco nos dio esta espada, cuando combatamos, levantaremos un canto en su honor.",
  rules: {
    equipGate: {
      lineage: "defender",
    },
  },
  behavior: [
    {
      trigger: "bearer-leaves-play",
      goldCost: 0,
      operations: [
        {
          kind: "banish",
          amount: 1,
          fromZones: ["Graveyard"],
          target: {
            side: "own",
            area: "all",
            lineage: "none",
            flags: ["SelfOnly"],
          },
        },
        {
          kind: "move-card",
          amount: 1,
          fromZones: ["Hand", "Graveyard", "Banished"],
          binding: "event-card",
          target: {
            side: "own",
            area: "single",
            lineage: "none",
            flags: [],
          },
          toZone: "hand",
        },
      ],
      optional: 1,
    },
  ],
  source: {
    recordId: 9131,
    torSlug: "arabar",
    catalogueName: "arabar",
  },
} satisfies IMyloCardEntry;
