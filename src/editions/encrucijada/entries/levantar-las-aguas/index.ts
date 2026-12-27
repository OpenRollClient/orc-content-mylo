import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "306",
  name: {
    en: "Levantar las Aguas",
    es: "Levantar las Aguas",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "courtier",
  cost: 4,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Elige un Oro en juego, éste y todas sus copias pierden su habilidad por el resto del juego.",
  flavorText:
    "Mi Ka revienta con fuerza cuando ve a mi pueblo morir de hambre y a los invasores creerse amos de la tierra.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "apply-aura",
          amount: 1,
          aura: {
            side: "any",
            suppress: 1,
            kindFlags: ["Gold"],
          },
          duration: "permanent",
          useName: 1,
          target: {
            side: "any",
            area: "single",
            flags: ["IncludeGold"],
            lineage: "none",
            kindFlags: ["Gold"],
            zones: ["Reserve", "Paid"],
          },
        },
      ],
    },
  ],
  source: {
    recordId: 9293,
    torSlug: "levantar_las_aguas",
    catalogueName: "levantar las aguas",
  },
} satisfies IMyloCardEntry;
