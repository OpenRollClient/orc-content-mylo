import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "156",
  name: {
    en: "Gwynn",
    es: "Gwynn",
  },
  kind: "ally",
  lineage: "challenger",
  rarity: "vassal",
  cost: 3,
  force: 3,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Si Gwynn es declarado atacante, no puedes declarar otros Aliados atacantes.",
  flavorText:
    "El señor de las hadas subterráneas es oscuro, pero correcto y sabe muy bien cual es su misión en este mundo.",
  rules: {
    combatFlags: ["OnlyDeclaredAttacker"],
  },
  behavior: [],
  source: {
    recordId: 9013,
    torSlug: "gwynn",
    catalogueName: "gwynn",
  },
} satisfies IMyloCardEntry;
