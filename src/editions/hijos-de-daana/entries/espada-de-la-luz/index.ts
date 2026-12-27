import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "060",
  name: {
    en: "Espada de la Luz",
    es: "Espada de la Luz",
  },
  kind: "weapon",
  lineage: "none",
  rarity: "royal",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Si el portador de Espada de la Luz es un Aliado de raza Olímpico, gana 1 a la fuerza. Si el portador de Espada de la Luz es Lugh, gana 1 a la fuerza por cada Aliado Oiímpico que tengas en juego.",
  flavorText:
    "La espada de los héroes; con ella Lugh salvará a la Tierra de su martirio.",
  rules: {
    forceModifiers: [
      {
        amount: 1,
        condition: "bearer-lineage",
        lineage: "olympian",
      },
      {
        amount: 1,
        condition: "bearer-per-own-lineage",
        lineage: "olympian",
        conditionGate: {
          kind: "bearer-matches",
          cardNameKey: "lugh",
        },
      },
    ],
  },
  behavior: [],
  source: {
    recordId: 8917,
    torSlug: "espada_de_la_luz",
    catalogueName: "espada de la luz",
  },
} satisfies IMyloCardEntry;
