import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "016",
  name: {
    en: "Devorador de Almas",
    es: "Devorador de Almas",
  },
  kind: "ally",
  lineage: "shadow",
  rarity: "royal",
  cost: 4,
  force: 3,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Devorador de Almas no puede ser declarado atacante. En respuesta a que tu oponente declare su ataque, debe destruir sus Aliados que no sean declarados atacantes.",
  flavorText: "No mires atrás hermano, algo respira en tu hombro.",
  rules: {
    protectionFlags: ["CannotAttack"],
  },
  behavior: [
    {
      trigger: "opponent-attack",
      goldCost: 0,
      operations: [
        {
          kind: "destroy",
          amount: 0,
          target: {
            side: "opposing",
            area: "all",
            lineage: "none",
            flags: ["RequiresDefending"],
            zones: ["Defense"],
          },
        },
      ],
    },
  ],
  source: {
    recordId: 8873,
    torSlug: "devorador_de_almas",
    catalogueName: "devorador de almas",
  },
} satisfies IMyloCardEntry;
