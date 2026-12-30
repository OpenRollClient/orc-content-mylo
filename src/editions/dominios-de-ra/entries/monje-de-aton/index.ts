import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "186",
  name: {
    en: "Monje de Aton",
    es: "Monje de Aton",
  },
  kind: "ally",
  lineage: "priest",
  rarity: "vassal",
  cost: 3,
  force: 3,
  printedKeywords: [],
  abilityFamilies: ["move-or-reorder", "resource-cost"],
  abilityNotes: [
    "Ra #313. With two friendly Priests, spend two Gold once to return any other Ally.",
  ],
  abilityTextEs:
    "En tu Fase de Vigilia, sólo una vez por turno, si tienes 3 o más Aliados de raza Sacerdote en juego, puedes pagar 3 Oros para subir un Aliado en juego a la Mano.",
  flavorText:
    "Tu amanecer es bello en el horizonte del cielo, ¡Oh, Atón vivo, comienza de vida! Llenas las tierras todas con tu belleza; porque eres hermoso, grande, brillante, alto sobre el mundo, tus rayos abarcan las tierras cuanto has hecho.",
  behavior: [
    {
      trigger: "activate",
      goldCost: 2,
      operations: [
        {
          kind: "move-card",
          amount: 1,
          target: {
            side: "any",
            area: "single",
            lineage: "none",
            flags: ["ExcludeSelf"],
            kindFlags: ["Ally"],
          },
          fromZones: ["InPlay"],
          toZone: "hand",
        },
      ],
      usesPerTurn: 1,
      condition: {
        kind: "min-own-lineage-in-play",
        count: 2,
        lineage: "priest",
      },
    },
  ],
  source: {
    recordId: 1934,
    torSlug: "monje-de-aton",
    catalogueName: "monje de aton",
  },
} satisfies IMyloCardEntry;
