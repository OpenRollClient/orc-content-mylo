import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "130",
  name: {
    en: "Urisk",
    es: "Urisk",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "courtier",
  cost: 0,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["draw"],
  abilityNotes: ["Each player draws 2."],
  abilityTextEs: "Cada jugador roba 2 cartas.",
  flavorText:
    "Cuidado, no te salgas del camino o este vampiro cambia formas tomara tu espíritu.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "draw",
          amount: 2,
          fromZones: "castle",
        },
        {
          kind: "draw",
          amount: 2,
          fromZones: "castle",
          target: {
            side: "opposing",
            area: "all",
            lineage: "none",
            flags: [],
          },
        },
      ],
    },
  ],
  source: {
    recordId: 1406,
    torSlug: "urisk",
    catalogueName: "urisk",
    unityArtworkId: 530,
  },
} satisfies IMyloCardEntry;
