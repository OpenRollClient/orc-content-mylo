import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "006",
  name: {
    en: "Neptuno",
    es: "Neptuno",
  },
  kind: "ally",
  lineage: "olympian",
  rarity: "royal",
  cost: 5,
  force: 3,
  printedKeywords: ["Unique"],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Carta Única. En respuesta a finalizar tu turno, puedes agrupar tu Oro pagado.",
  flavorText:
    "Sus mares transportan las riquezas de un imperio. Honremos a Neptuno, y seremos prósperos.",
  rules: {
    flags: ["Unique"],
  },
  behavior: [
    {
      trigger: "end-turn",
      goldCost: 0,
      operations: [
        {
          kind: "regroup-card",
          amount: 0,
          target: {
            side: "own",
            area: "all",
            lineage: "none",
            flags: ["IncludeGold"],
            zones: ["Paid"],
            kindFlags: ["Gold"],
          },
          fromZones: ["Paid"],
        },
      ],
      optional: 1,
    },
  ],
  source: {
    recordId: 8799,
    torSlug: "neptuno",
    catalogueName: "neptuno",
  },
} satisfies IMyloCardEntry;
