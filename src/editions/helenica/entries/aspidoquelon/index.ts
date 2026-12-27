import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "196",
  name: {
    en: "Aspidoquelon",
    es: "Aspidoquelon",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "vassal",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En tu Fase de Vigilia y hasta el final del turno, uno de tus Tótem pierde su habilidad y se considera Aliado. Después, en tu Fase de Ataque, puede ser declarado atacante con fuerza igual a su coste.",
  flavorText:
    "Una isla viviente, en realidad, una gran tortura que duerme profundamente.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "suppress-abilities",
          amount: 1,
          target: {
            side: "own",
            area: "single",
            flags: [],
            lineage: "none",
            kindFlags: ["Totem"],
            zones: ["Support"],
          },
          duration: "turn",
        },
        {
          kind: "change-kind-or-lineage",
          amount: 1,
          newKind: "ally",
          target: {
            side: "own",
            area: "single",
            flags: [],
            lineage: "none",
            kindFlags: ["Totem"],
            zones: ["Support"],
          },
          dynamicAmount: "target-cost",
          duration: "turn",
          restoreZone: 1,
          cardFlags: ["AttackOnEntry"],
        },
      ],
    },
  ],
  rules: {
    flags: ["VigilOnly"],
  },
  source: {
    recordId: 1708,
    torSlug: "aspidoquelon",
    catalogueName: "aspidoquelon",
  },
} satisfies IMyloCardEntry;
