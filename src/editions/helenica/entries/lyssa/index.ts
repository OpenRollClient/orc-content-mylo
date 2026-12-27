import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "168",
  name: {
    en: "Lyssa",
    es: "Lyssa",
  },
  kind: "ally",
  lineage: "olympian",
  rarity: "vassal",
  cost: 2,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En Guerra de Talismánes, puedes destruir a Lyssa para que un Aliado atacante oponente sea devuelto a la Línea de Defensa.",
  flavorText:
    "Demonio de la ira y la rabia, señora de la perdición, aléjate de mi alma, aléjate de mis pensamientos.",
  behavior: [
    {
      trigger: "activate",
      goldCost: 0,
      operations: [
        {
          kind: "regroup-card",
          amount: 1,
          target: {
            side: "opposing",
            area: "single",
            lineage: "none",
            flags: ["RequiresAttacking"],
            zones: ["Attack"],
          },
        },
      ],
      activationCosts: [
        {
          kind: "sacrifice-self",
          amount: 1,
        },
      ],
      condition: {
        kind: "during-combat",
      },
    },
  ],
  source: {
    recordId: 1680,
    torSlug: "lyssa",
    catalogueName: "lyssa",
  },
} satisfies IMyloCardEntry;
