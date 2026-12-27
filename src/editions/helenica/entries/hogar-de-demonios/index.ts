import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "056",
  name: {
    en: "Hogar de Demonios",
    es: "Hogar de Demonios",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "royal",
  cost: 6,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Todos los Aliados en ambas Zonas de Destierro son puestos en juego sin pagar su coste.",
  flavorText:
    "En una caverna oscura, lejos de la mirada de los dioses, oscuros monstruos emergen para desatar su ira, no habrá hombre lo suficientemente fuerte para detenerlos.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "move-card",
          amount: 0,
          target: {
            side: "any",
            area: "all",
            lineage: "none",
            flags: [],
            zones: ["Banished"],
            kindFlags: ["Ally"],
          },
          fromZones: ["Banished"],
          toZone: "defense",
          placement: "default",
        },
      ],
    },
  ],
  source: {
    recordId: 1568,
    torSlug: "hogar-de-demonios",
    catalogueName: "hogar de demonios",
  },
} satisfies IMyloCardEntry;
