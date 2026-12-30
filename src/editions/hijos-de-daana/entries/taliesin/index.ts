import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "035",
  name: {
    en: "Taliesin",
    es: "Taliesin",
  },
  kind: "ally",
  lineage: "defender",
  rarity: "royal",
  cost: 4,
  force: 2,
  printedKeywords: [],
  abilityFamilies: ["search", "play-permission", "uniqueness"],
  abilityNotes: [
    "Only one in play per controller. On entry, optionally summon a Faerie from the Castle.",
  ],
  abilityTextEs:
    "Cuando Taliesin entra en juego, puedes buscar un Aliado de raza Faerie en tu Mazo Castillo y ponerlo en juego sin pagar su coste.",
  flavorText: "Bales es su tierra, las canciones y la magia su dominio, una sonrisa, su bandera.",
  rules: { flags: ["Errante"] },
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
            lineage: "faerie",
            flags: [],
            zones: ["Castle"],
            kindFlags: ["Ally"],
          },
          fromZones: ["Castle"],
          toZone: "defense",
          placement: "free-play",
          optional: 1,
        },
      ],
    },
  ],
  source: {
    recordId: 8892,
    torSlug: "taliesin",
    catalogueName: "taliesin",
  },
} satisfies IMyloCardEntry;
