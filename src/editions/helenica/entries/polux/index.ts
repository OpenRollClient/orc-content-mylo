import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "025",
  name: {
    en: "Polux",
    es: "Polux",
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
    "Si Pólux es declarado atacante junto a Castor, gana 2 a la fuerza hasta el final del turno.",
  flavorText:
    "Campeón de lucha, jamás ha perdido en una pelea. Lo que recuerda cada vez que se le pregunta.",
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
            cardNameKey: "castor",
          },
        },
      ],
    },
  ],
  source: {
    recordId: 1537,
    torSlug: "polux",
    catalogueName: "polux",
  },
} satisfies IMyloCardEntry;
