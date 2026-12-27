import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "022",
  name: {
    en: "Gladiador",
    es: "Gladiador",
  },
  kind: "ally",
  lineage: "hero",
  rarity: "vassal",
  cost: 3,
  force: 3,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Si Gladiador hace daño al Mazo Castillo oponente, puedes robar una carta.",
  flavorText:
    "¿De dónde vienes hijo del olvido? ¿Pelearás por ti o por tu emperador?.",
  behavior: [
    {
      trigger: "self-deals-castle-damage",
      goldCost: 0,
      operations: [
        {
          kind: "draw",
          amount: 1,
          fromZones: "castle",
        },
      ],
      optional: 1,
    },
  ],
  source: {
    recordId: 8815,
    torSlug: "gladiador",
    catalogueName: "gladiador",
  },
} satisfies IMyloCardEntry;
