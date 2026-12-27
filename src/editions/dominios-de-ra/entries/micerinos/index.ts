import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "025",
  name: {
    en: "Micerinos",
    es: "Micerinos",
  },
  kind: "ally",
  lineage: "pharaoh",
  rarity: "royal",
  cost: 2,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Cuando Micerinos entra en juego, busca 1 Tótem en el Mazo Castillo oponente y destiérralo.",
  flavorText:
    "Educar a un pueblo es fundamental, hijo mío. Si quieres que alguien cuente tu historia, tiene que haber alguien que pueda escribirla.",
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
            zones: ["Castle"],
            kindFlags: ["Totem"],
          },
          fromZones: ["Castle"],
          toZone: "banished",
          minCount: 1,
          maxCount: 1,
        },
      ],
    },
  ],
  source: {
    recordId: 1773,
    torSlug: "micerinos",
    catalogueName: "micerinos",
  },
} satisfies IMyloCardEntry;
