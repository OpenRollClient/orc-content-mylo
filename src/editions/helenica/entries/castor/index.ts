import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "024",
  name: {
    en: "Castor",
    es: "Castor",
  },
  kind: "ally",
  lineage: "hero",
  rarity: "royal",
  cost: 2,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Si Castor es declarado atacante junto a Pólux, gana 2 a la fuerza hasta el final del turno.",
  flavorText:
    "Inseparable de Pólux, su hermano, le acompañó en la travesía de los arconautas.",
  behavior: [
    {
      trigger: "attack",
      goldCost: 0,
      operations: [
        {
          kind: "modify-turn-force",
          amount: 2,
          target: {
            side: "own",
            area: "single",
            lineage: "none",
            flags: ["SelfOnly"],
          },
          duration: "turn",
          condition: {
            kind: "min-zone-count",
            count: 1,
            kindFlags: ["Ally"],
            zones: ["Attack"],
            side: "own",
            cardNameKey: "polux",
          },
        },
      ],
    },
  ],
  source: {
    recordId: 1536,
    torSlug: "castor",
    catalogueName: "castor",
  },
} satisfies IMyloCardEntry;
