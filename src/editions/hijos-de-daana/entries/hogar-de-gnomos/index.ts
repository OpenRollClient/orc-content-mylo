import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "215",
  name: {
    en: "Hogar de Gnomos",
    es: "Hogar de Gnomos",
  },
  kind: "totem",
  lineage: "none",
  rarity: "vassal",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En tu Fase de Vigilia, si tienes más de 3 Aliados en juego, elige uno para que sea imbloqueable.",
  flavorText:
    "Bueno, compartiremos contigo el conocimiento y la fortuna, a cambio de algo de cerveza negra.",
  behavior: [
    {
      trigger: "activate",
      goldCost: 0,
      operations: [
        {
          kind: "grant-flags",
          amount: 0,
          target: {
            side: "own",
            area: "single",
            lineage: "none",
            flags: [],
          },
          duration: "turn",
          cardFlags: ["Unblockable"],
        },
      ],
      usesPerTurn: 1,
      condition: {
        kind: "min-own-allies-in-play",
        count: 4,
      },
    },
  ],
  source: {
    recordId: 9072,
    torSlug: "hogar_de_gnomos",
    catalogueName: "hogar de gnomos",
  },
} satisfies IMyloCardEntry;
