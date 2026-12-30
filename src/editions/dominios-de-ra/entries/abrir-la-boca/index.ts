import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "190",
  name: {
    en: "Abrir la Boca",
    es: "Abrir la Boca",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "vassal",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["move-or-reorder"],
  abilityNotes: ["Ra #324. Shuffle an Ally in either attack line into its own Castle."],
  abilityTextEs:
    "Juega Abrir la Boca para que un Aliado oponente en Línea de Ataque no pueda ser agrupado por el resto del juego.",
  flavorText:
    "El ritual ha comenzado, el resto es secreto, sólo Anubis y Osiris saben qué ocurrirá.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "move-card",
          amount: 1,
          fromZones: ["Attack"],
          toZone: "castle",
          placement: "castle-shuffle",
          target: {
            side: "any",
            area: "single",
            lineage: "none",
            flags: [],
            kindFlags: ["Ally"],
            zones: ["Attack"],
          },
        },
      ],
    },
  ],
  source: {
    recordId: 1938,
    torSlug: "abrir-la-boca",
    catalogueName: "abrir la boca",
  },
} satisfies IMyloCardEntry;
