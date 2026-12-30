import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "147",
  name: {
    en: "Wepwawet",
    es: "Wepwawet",
  },
  kind: "ally",
  lineage: "eternal",
  rarity: "vassal",
  cost: 3,
  force: 3,
  printedKeywords: ["Fury"],
  abilityFamilies: ["attack-or-block", "search"],
  abilityNotes: [
    "Relatos de Dominios de Ra. Immediate attack. Once per Vigil two Eternals allow recovery of an Ally.",
  ],
  abilityTextEs:
    "Si tienes en juego dos o mas Aliados de raza Eterno, puedes barajar a Wepwawer para buscar un Aliado en tu Cementerio y ponerlo en tu Mano.",
  flavorText:
    "Es feroz y solitario, maldito seas si interrumpes su sagrada misión, maldito serás si pruebas el sabor de sus garras.",
  rules: { flags: ["AttackOnEntry"] },
  behavior: [
    {
      trigger: "activate",
      goldCost: 0,
      usesPerTurn: 1,
      condition: { kind: "min-own-lineage-in-play", lineage: "eternal", count: 2 },
      operations: [
        {
          kind: "search-zone",
          amount: 1,
          minCount: 1,
          maxCount: 1,
          target: {
            side: "own",
            area: "single",
            flags: [],
            lineage: "none",
            kindFlags: ["Ally"],
            zones: ["Graveyard"],
          },
          fromZones: ["Graveyard"],
          toZone: "hand",
        },
      ],
    },
  ],
  source: {
    recordId: 1895,
    torSlug: "wepwawet",
    catalogueName: "wepwawet",
  },
} satisfies IMyloCardEntry;
