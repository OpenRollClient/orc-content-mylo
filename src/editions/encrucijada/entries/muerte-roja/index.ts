import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "304",
  name: {
    en: "Muerte Roja",
    es: "Muerte Roja",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "courtier",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Todos los Aliados declarados atacantes pierden su habilidad hasta la Fase Final.",
  flavorText:
    "Levántate y obedece dama de la muerte, destruye a mis enemigos, protege a mi Faraón.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "suppress-abilities",
          amount: 0,
          target: {
            side: "any",
            area: "all",
            lineage: "none",
            flags: ["RequiresAttacking"],
            zones: ["Attack"],
          },
          duration: "turn",
        },
      ],
    },
  ],
  source: {
    recordId: 9291,
    torSlug: "muerte_roja",
    catalogueName: "muerte roja",
  },
} satisfies IMyloCardEntry;
