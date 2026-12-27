import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "037",
  name: {
    en: "Figol el Druida",
    es: "Figol el Druida",
  },
  kind: "ally",
  lineage: "defender",
  rarity: "royal",
  cost: 3,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Si Figol el Druida es declarado bloqueador, todos los Aliados oponentes que fueron declarados atacantes, vuelven a la Línea de Defensa.",
  flavorText:
    "¡Con mis llamas quemaré a los fomores y les haré retroceder como cobardes gallinas.",
  behavior: [
    {
      trigger: "block",
      goldCost: 0,
      operations: [
        {
          kind: "regroup-card",
          amount: 0,
          target: {
            side: "opposing",
            area: "all",
            lineage: "none",
            flags: ["RequiresAttacking"],
            zones: ["Attack"],
          },
        },
      ],
    },
  ],
  source: {
    recordId: 8894,
    torSlug: "figol_el_druida",
    catalogueName: "figol el druida",
  },
} satisfies IMyloCardEntry;
