import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "095",
  name: {
    en: "Tumulario",
    es: "Tumulario",
  },
  kind: "ally",
  lineage: "shadow",
  rarity: "courtier",
  cost: 4,
  force: 1,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Cuando Tumulario entra en juego, ambos jugadores pueden poner un Aliado de su Cementerio en su Línea de Defensa sin pagar su coste.",
  flavorText:
    "Los muertos sin paz se levantarán, buscando venganza: trayendo destrucción para aquellos que aún viven.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "move-card",
          amount: 1,
          select: 1,
          target: {
            side: "own",
            area: "single",
            flags: [],
            lineage: "none",
            kindFlags: ["Ally"],
            zones: ["Graveyard"],
          },
          toZone: "defense",
          fromZones: ["Graveyard"],
          placement: "free-play",
          optional: 1,
        },
        {
          kind: "move-card",
          amount: 1,
          target: {
            side: "opposing",
            area: "single",
            flags: [],
            lineage: "none",
            kindFlags: ["Ally"],
            zones: ["Graveyard"],
          },
          toZone: "defense",
          fromZones: ["Graveyard"],
          placement: "free-play",
          opponentChooses: 1,
          freePlayForOwner: 1,
          optional: 1,
        },
      ],
    },
  ],
  source: {
    recordId: 8952,
    torSlug: "tumulario",
    catalogueName: "tumulario",
  },
} satisfies IMyloCardEntry;
