import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "120",
  name: {
    en: "Abrir Portal",
    es: "Abrir Portal",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "courtier",
  cost: 4,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["search", "play-permission", "banish", "cancel-or-suppress"],
  abilityNotes: [
    "Daana Anniversary. Vigil only. Play an Ally up to cost four from Graveyard for free and suppress then banish it at turn end.",
  ],
  abilityTextEs:
    "Busca Angus Og en tu Cementerio y ponlo en tu Línea de Defensa sin pagar su coste.",
  flavorText: "Angus sonrió, abrió un portal frente a sus ojos, miles de mundos se abrieron.",
  rules: { flags: ["VigilOnly"] },
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "search-zone",
          amount: 1,
          minCount: 1,
          maxCount: 1,
          fromZones: ["Graveyard"],
          toZone: "defense",
          placement: "free-play",
          invokeTrigger: "enter",
          target: {
            side: "own",
            area: "single",
            flags: [],
            lineage: "none",
            kindFlags: ["Ally"],
            zones: ["Graveyard"],
            maxCost: 4,
          },
        },
        {
          kind: "suppress-abilities",
          amount: 1,
          duration: "turn",
          binding: "selection",
          timing: "turn-end",
          target: { side: "own", area: "single", flags: [], lineage: "none", kindFlags: ["Ally"] },
        },
        {
          kind: "banish",
          amount: 1,
          binding: "selection",
          timing: "turn-end",
          target: { side: "own", area: "single", flags: [], lineage: "none", kindFlags: ["Ally"] },
        },
      ],
    },
  ],
  source: {
    recordId: 8977,
    torSlug: "abrir_portal",
    catalogueName: "abrir portal",
  },
} satisfies IMyloCardEntry;
