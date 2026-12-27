import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "016",
  name: {
    en: "Teseo",
    es: "Teseo",
  },
  kind: "ally",
  lineage: "hero",
  rarity: "royal",
  cost: 4,
  force: 3,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En respuesta a que Teseo haga daño al Mazo Castillo oponente, puedes destruirle un Aliado.",
  flavorText:
    "Entra en el laberinto, joven Teseo…si eres valiente tal vez logres salir.",
  behavior: [
    {
      trigger: "self-deals-castle-damage",
      goldCost: 0,
      operations: [
        {
          kind: "destroy",
          amount: 1,
          select: 1,
          target: {
            side: "opposing",
            area: "single",
            flags: [],
            lineage: "none",
            kindFlags: ["Ally"],
          },
          optional: 1,
        },
      ],
    },
  ],
  source: {
    recordId: 1528,
    torSlug: "teseo",
    catalogueName: "teseo",
  },
} satisfies IMyloCardEntry;
