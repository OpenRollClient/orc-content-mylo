import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "053",
  name: {
    en: "Urano",
    es: "Urano",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "royal",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["search", "play-permission", "banish"],
  abilityNotes: ["Exile on play. Find and play a copy of an Ally on either battlefield."],
  abilityTextEs:
    "En respuesta a bajar un Aliado, busca una copia de ese Aliado en tu Mazo Catillo y ponlo en tu Línea de Defensa sin pagar su coste.",
  flavorText: "El universo tuvo un hijo, de la tierra al espacio, su nombre fue adorado por todos.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      banishOnPlay: 1,
      operations: [
        {
          kind: "choose-mode",
          amount: 0,
          chooseKind: "choose-card-name",
          fromZones: ["Defense", "Attack"],
        },
        {
          kind: "search-zone",
          condition: {
            kind: "min-zone-count",
            zones: ["Defense", "Attack"],
            kindFlags: ["Ally"],
            side: "any",
            count: 1,
          },
          amount: 1,
          target: {
            side: "own",
            area: "single",
            flags: ["MatchChosenName"],
            lineage: "none",
            kindFlags: ["Ally"],
            zones: ["Castle"],
          },
          fromZones: ["Castle"],
          toZone: "defense",
          placement: "free-play",
        },
      ],
    },
  ],
  source: {
    recordId: 1565,
    torSlug: "urano",
    catalogueName: "urano",
  },
} satisfies IMyloCardEntry;
