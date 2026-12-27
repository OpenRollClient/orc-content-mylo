import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "100",
  name: {
    en: "Unicornio Oscuro",
    es: "Unicornio Oscuro",
  },
  kind: "ally",
  lineage: "shadow",
  rarity: "courtier",
  cost: 2,
  force: 3,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Si Unicornio Oscuro es bloqueado, debe ser desterrado en la Fase Final.",
  flavorText:
    "Las sombras se mueven veloces por el mundo, llevando olvido a los ligeros corazones humanos.,",
  behavior: [
    {
      trigger: "was-blocked",
      goldCost: 0,
      operations: [
        {
          kind: "banish",
          amount: 1,
          timing: "turn-end",
          target: {
            side: "own",
            area: "single",
            flags: ["SelfOnly"],
            lineage: "none",
            kindFlags: ["Ally"],
          },
        },
      ],
    },
  ],
  source: {
    recordId: 8957,
    torSlug: "unicornio_oscuro",
    catalogueName: "unicornio oscuro",
  },
} satisfies IMyloCardEntry;
