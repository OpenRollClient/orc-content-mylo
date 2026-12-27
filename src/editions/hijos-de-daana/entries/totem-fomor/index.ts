import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "145",
  name: {
    en: "Totem Fomor",
    es: "Totem Fomor",
  },
  kind: "totem",
  lineage: "none",
  rarity: "courtier",
  cost: 6,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En tu Fase de Vigilia puedes pagar 6 de Oro para que un Aliado oponente pase a tu Línea de Defensa por el resto del juego.",
  flavorText:
    "Escucha nuestras palabras, cae seducido por nuestro poder, somos nosotros quienes estamos tras tus peores pesadillas.",
  behavior: [
    {
      trigger: "activate",
      goldCost: 6,
      operations: [
        {
          kind: "steal-control",
          amount: 1,
          target: {
            side: "opposing",
            area: "single",
            lineage: "none",
            flags: [],
          },
          duration: "permanent",
        },
      ],
      usesPerTurn: 50,
    },
  ],
  source: {
    recordId: 9002,
    torSlug: "totem_fomor",
    catalogueName: "totem fomor",
  },
} satisfies IMyloCardEntry;
