import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "131",
  name: {
    en: "Mineros del Lapislazuli",
    es: "Mineros del Lapislazuli",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "courtier",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Busca una carta de Oro en tu Mazo Castillo y ponla en juego. Roba una carta.",
  flavorText:
    "La piedra pura como el cielo nos cuesta la vida, cada vez que un egipcio usa estas joyas, debe recordar que está consumiendo la vida de un Nubio o Beduino, los esclavos no importamos en este mundo sin fe.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "search-zone",
          amount: 1,
          target: {
            side: "own",
            area: "single",
            lineage: "none",
            flags: ["IncludeGold"],
            zones: ["Castle"],
            kindFlags: ["Gold"],
          },
          fromZones: ["Castle"],
          toZone: "reserve",
          placement: "free-play",
          minCount: 1,
          maxCount: 1,
        },
        {
          kind: "draw",
          amount: 1,
          fromZones: "castle",
        },
      ],
    },
  ],
  source: {
    recordId: 1879,
    torSlug: "mineros-del-lapislazuli",
    catalogueName: "mineros del lapislazuli",
  },
} satisfies IMyloCardEntry;
