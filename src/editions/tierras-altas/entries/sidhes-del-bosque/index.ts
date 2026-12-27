import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "345",
  name: {
    en: "Sidhes del Bosque",
    es: "Sidhes del Bosque",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "vassal",
  cost: 6,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En tu fase de vigilia, juega sidhes del bosque para buscar todas las copias de Armada elfica en tu mazo castillo y ponerlas en juego sin pagar su coste",
  flavorText:
    "Los elfos buscan refugio en el bosque Ah’ funcionara su corte, pobre del humano que interrumpa su sesion.",
  rules: {
    flags: ["VigilOnly"],
  },
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "search-zone",
          amount: 50,
          target: {
            side: "own",
            area: "single",
            lineage: "none",
            flags: [],
            zones: ["Castle"],
            kindFlags: ["Ally"],
            cardNameKey: "armada-elfica",
          },
          fromZones: ["Castle"],
          toZone: "defense",
          placement: "free-play",
          minCount: 50,
          maxCount: 50,
        },
      ],
    },
  ],
  source: {
    recordId: 9202,
    torSlug: "sidhes_del_bosque",
    catalogueName: "sidhes del bosque",
  },
} satisfies IMyloCardEntry;
