import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "161",
  name: {
    en: "Lycaon",
    es: "Lycaon",
  },
  kind: "ally",
  lineage: "hero",
  rarity: "vassal",
  cost: 4,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En respuesta a que tu oponente baje un Aliado de raza Olímpico, puedes subir Lycaón a tu mano para barajar dicho Aliado oponente.",
  flavorText:
    "Transformado en un licántropo por los dioses, ahora ve la creación con ojos de fiera.",
  behavior: [
    {
      trigger: "opponent-play",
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
          fromZones: ["InPlay"],
          toZone: "hand",
        },
        {
          kind: "move-card",
          amount: 1,
          target: {
            side: "opposing",
            area: "single",
            lineage: "olympian",
            flags: [],
          },
          fromZones: ["Defense", "Attack"],
          toZone: "castle",
          placement: "castle-shuffle",
        },
      ],
      optional: 1,
      triggerFilter: {
        side: "opposing",
        kindFlags: ["Ally"],
        lineage: "olympian",
      },
    },
  ],
  source: {
    recordId: 1673,
    torSlug: "lycaon",
    catalogueName: "lycaon",
  },
} satisfies IMyloCardEntry;
