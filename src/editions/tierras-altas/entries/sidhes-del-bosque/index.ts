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
  cost: 5,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["search", "play-permission", "temporary-control"],
  abilityNotes: [
    "Daana Relatos. Find an Ally in the opposing Castle and play it under your control.",
  ],
  abilityTextEs:
    "En tu fase de vigilia, juega sidhes del bosque para buscar todas las copias de Armada elfica en tu mazo castillo y ponerlas en juego sin pagar su coste",
  flavorText:
    "Los elfos buscan refugio en el bosque Ah’ funcionara su corte, pobre del humano que interrumpa su sesion.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "search-zone",
          amount: 1,
          target: {
            side: "opposing",
            area: "single",
            lineage: "none",
            flags: [],
            kindFlags: ["Ally"],
            zones: ["Castle"],
          },
          fromZones: ["Castle"],
          toZone: "defense",
          placement: "free-play",
          minCount: 1,
          maxCount: 1,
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
