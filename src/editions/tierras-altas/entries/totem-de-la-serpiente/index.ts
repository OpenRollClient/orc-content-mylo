import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "355",
  name: {
    en: "Totem de la Serpiente",
    es: "Totem de la Serpiente",
  },
  kind: "totem",
  lineage: "none",
  rarity: "vassal",
  cost: 2,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Mientras tótem de la sierpiente está en juego, tus aliados de raza sombra ganan 1 a la fuerza.",
  flavorText:
    "Gracias por tus dones serpiente negra. Ahora soy un agente del caos.",
  rules: {
    forceModifiers: [
      {
        condition: "own-lineage",
        amount: 1,
        lineage: "shadow",
      },
    ],
  },
  behavior: [],
  source: {
    recordId: 9212,
    torSlug: "totem_de_la_serpiente",
    catalogueName: "totem de la serpiente",
  },
} satisfies IMyloCardEntry;
