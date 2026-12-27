import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "284",
  name: {
    en: "Ratis",
    es: "Ratis",
  },
  kind: "ally",
  lineage: "challenger",
  rarity: "courtier",
  cost: 2,
  force: 4,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Ratis no puede ser declarado Atacante. En respuesta a que tu oponente declare ataque, todos sus Aliados de Raza Sombra pierden 1 a la fuerza.",
  flavorText:
    "La diosa de la fortaleza, protegía las tierras del norte de Inglaterra, suyo fue el don de la estrategia y la guerra justa.",
  rules: {
    flags: ["BlockOnly"],
  },
  behavior: [
    {
      trigger: "opponent-attack",
      goldCost: 0,
      operations: [
        {
          kind: "modify-turn-force",
          amount: -1,
          target: {
            side: "opposing",
            area: "all",
            lineage: "shadow",
            flags: [],
          },
        },
      ],
    },
  ],
  source: {
    recordId: 9141,
    torSlug: "ratis",
    catalogueName: "ratis",
  },
} satisfies IMyloCardEntry;
